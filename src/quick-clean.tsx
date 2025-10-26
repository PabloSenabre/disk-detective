import { List, ActionPanel, Action, Icon, showToast, Toast, Color, confirmAlert, Alert, Detail, useNavigation } from "@raycast/api";
import { useEffect, useState } from "react";
import {
  findNodeModules,
  findCacheDirectories,
  findDockerData,
  findXcodeData,
  formatBytes,
  FileItem,
} from "./utils/diskUtils";
import { getItemInfo, getSafetyBadge } from "./utils/itemInfo";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

type CleanCategory = "node_modules" | "cache" | "docker" | "xcode";

interface CleanItem extends FileItem {
  category: CleanCategory;
}

// Component for detailed item view
function ItemDetailView({ item, category, onDelete }: { item: FileItem; category: CleanCategory; onDelete: () => void }) {
  const { pop } = useNavigation();
  const info = getItemInfo(item.name, category);

  const getSafetyLevelText = (level: "safe" | "caution" | "danger") => {
    switch (level) {
      case "safe":
        return "SAFE";
      case "caution":
        return "CAUTION";
      case "danger":
        return "DANGER";
    }
  };

  const handleDelete = async () => {
    // Show confirmation
    let confirmMessage = `Path: ${item.path}\nSize: ${formatBytes(item.size)}\n\n`;
    confirmMessage += `${info.safetyMessage}\n\n`;
    confirmMessage += `What happens: ${info.whatHappensIfDeleted}\n\n`;
    if (info.warning) {
      confirmMessage += `⚠️ WARNING: ${info.warning}\n\n`;
    }
    confirmMessage += "This action cannot be undone.";

    const confirmed = await confirmAlert({
      title: `Delete "${item.name}"?`,
      message: confirmMessage,
      primaryAction: {
        title: "Delete",
        style: info.safetyLevel === "danger" ? Alert.ActionStyle.Destructive : Alert.ActionStyle.Default,
      },
    });

    if (!confirmed) return;

    try {
      await showToast({
        style: Toast.Style.Animated,
        title: "Deleting...",
      });

      await execAsync(`rm -rf "${item.path}"`);

      await showToast({
        style: Toast.Style.Success,
        title: "Deleted successfully!",
        message: `Freed ${formatBytes(item.size)}`,
      });

      // Wait a moment to let user see the success message
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Close detail view and refresh list
      pop();
      onDelete();
    } catch (error) {
      await showToast({
        style: Toast.Style.Failure,
        title: "Failed to delete",
        message: String(error),
      });
    }
  };

  const markdown = `
# ${item.name}

**Type:** ${info.description}

**Size:** ${formatBytes(item.size)}

**Location:** \`${item.path}\`

---

## Safety Level: ${getSafetyLevelText(info.safetyLevel).toUpperCase()}

${info.safetyMessage}

---

## Impact

**What happens if deleted:**

${info.whatHappensIfDeleted}

**How to regenerate:**

${info.howToRegenerate}

${info.warning ? `\n---\n\n## Warning\n\n${info.warning}` : ""}

---

## Recommendation

${
  info.safetyLevel === "safe"
    ? "This item is safe to delete. It can be easily regenerated when needed."
    : info.safetyLevel === "caution"
      ? "Delete with caution. While regenerable, it might take time or you might lose some configuration."
      : "Only delete if you are absolutely sure. This may contain irreplaceable data."
}
`;

  return (
    <Detail
      markdown={markdown}
      navigationTitle={item.name}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label title="Name" text={item.name} />
          <Detail.Metadata.Label title="Size" text={formatBytes(item.size)} />
          <Detail.Metadata.Label 
            title="Safety" 
            text={getSafetyLevelText(info.safetyLevel)}
            icon={{ 
              source: Icon.Circle, 
              tintColor: info.safetyLevel === "safe" ? Color.Green : info.safetyLevel === "caution" ? Color.Orange : Color.Red 
            }}
          />
          <Detail.Metadata.Separator />
          <Detail.Metadata.Label title="Category" text={category} />
          <Detail.Metadata.Label title="Type" text={info.description} />
        </Detail.Metadata>
      }
      actions={
        <ActionPanel>
          <Action
            title="Delete This Item"
            icon={Icon.Trash}
            style={Action.Style.Destructive}
            onAction={handleDelete}
            shortcut={{ modifiers: ["ctrl"], key: "x" }}
          />
          <Action.ShowInFinder path={item.path} />
          <Action.CopyToClipboard title="Copy Path" content={item.path} />
        </ActionPanel>
      }
    />
  );
}

export default function QuickClean() {
  const [items, setItems] = useState<CleanItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<CleanCategory | "all">("all");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    await showToast({
      style: Toast.Style.Animated,
      title: "Searching for cleanable items...",
      message: "This might take a moment",
    });

    try {
      const nodeModules = findNodeModules().map((item) => ({ ...item, category: "node_modules" as CleanCategory }));
      const caches = findCacheDirectories().map((item) => ({ ...item, category: "cache" as CleanCategory }));
      const docker = findDockerData().map((item) => ({ ...item, category: "docker" as CleanCategory }));
      const xcode = findXcodeData().map((item) => ({ ...item, category: "xcode" as CleanCategory }));

      const allItems = [...nodeModules, ...caches, ...docker, ...xcode].sort((a, b) => b.size - a.size);

      setItems(allItems);

      const totalSize = allItems.reduce((sum, item) => sum + item.size, 0);

      await showToast({
        style: Toast.Style.Success,
        title: "Search complete!",
        message: `Found ${allItems.length} items (${formatBytes(totalSize)} total)`,
      });
    } catch (error) {
      await showToast({
        style: Toast.Style.Failure,
        title: "Search failed",
        message: String(error),
      });
    } finally {
      setIsLoading(false);
    }
  };

  const cleanItem = async (item: CleanItem) => {
    // Special handling for Docker items
    if (item.category === "docker" && item.path.startsWith("docker-")) {
      const dockerType = item.path.replace("docker-", "");
      let dockerCommand = "";

      switch (dockerType) {
        case "images":
          dockerCommand = "docker image prune -a -f";
          break;
        case "containers":
          dockerCommand = "docker container prune -f";
          break;
        case "volumes":
          dockerCommand = "docker volume prune -f";
          break;
        case "build cache":
          dockerCommand = "docker builder prune -a -f";
          break;
        default:
          dockerCommand = "docker system prune -a -f --volumes";
      }

      const confirmed = await confirmAlert({
        title: `Clean ${item.name}?`,
        message: `This will run: ${dockerCommand}\n\nSize: ${formatBytes(item.size)}\n\nThis action cannot be undone.`,
        primaryAction: {
          title: "Clean",
          style: Alert.ActionStyle.Destructive,
        },
      });

      if (!confirmed) return;

      try {
        await showToast({
          style: Toast.Style.Animated,
          title: "Cleaning Docker...",
        });

        await execAsync(dockerCommand);

        await showToast({
          style: Toast.Style.Success,
          title: "Docker cleaned!",
          message: `Freed approximately ${formatBytes(item.size)}`,
        });

        await loadData();
      } catch (error) {
        await showToast({
          style: Toast.Style.Failure,
          title: "Failed to clean Docker",
          message: String(error),
        });
      }

      return;
    }

    // Regular file deletion for other items
    const info = getItemInfo(item.name, item.category);

    let confirmMessage = `Path: ${item.path}\nSize: ${formatBytes(item.size)}\n\n`;
    confirmMessage += `${info.safetyMessage}\n\n`;
    confirmMessage += `What happens: ${info.whatHappensIfDeleted}\n\n`;
    if (info.warning) {
      confirmMessage += `⚠️ WARNING: ${info.warning}\n\n`;
    }
    confirmMessage += "This action cannot be undone.";

    const confirmed = await confirmAlert({
      title: `Delete "${item.name}"?`,
      message: confirmMessage,
      primaryAction: {
        title: "Delete",
        style: info.safetyLevel === "danger" ? Alert.ActionStyle.Destructive : Alert.ActionStyle.Default,
      },
    });

    if (!confirmed) return;

    try {
      await showToast({
        style: Toast.Style.Animated,
        title: "Deleting...",
      });

      await execAsync(`rm -rf "${item.path}"`);

      await showToast({
        style: Toast.Style.Success,
        title: "Deleted successfully!",
        message: `Freed ${formatBytes(item.size)}`,
      });

      // Refresh the list
      await loadData();
    } catch (error) {
      await showToast({
        style: Toast.Style.Failure,
        title: "Failed to delete",
        message: String(error),
      });
    }
  };

  const cleanAll = async (category: CleanCategory) => {
    const itemsToClean = items.filter((item) => item.category === category);
    const totalSize = itemsToClean.reduce((sum, item) => sum + item.size, 0);

    const confirmed = await confirmAlert({
      title: `Delete all ${category}?`,
      message: `This will delete ${itemsToClean.length} items and free up ${formatBytes(totalSize)}.\n\nThis action cannot be undone.`,
      primaryAction: {
        title: `Delete All ${itemsToClean.length} Items`,
        style: Alert.ActionStyle.Destructive,
      },
    });

    if (!confirmed) return;

    try {
      await showToast({
        style: Toast.Style.Animated,
        title: `Deleting ${itemsToClean.length} items...`,
        message: "This might take a while",
      });

      let deleted = 0;
      for (const item of itemsToClean) {
        try {
          await execAsync(`rm -rf "${item.path}"`);
          deleted++;
        } catch (error) {
          console.error(`Failed to delete ${item.path}:`, error);
        }
      }

      await showToast({
        style: Toast.Style.Success,
        title: `Deleted ${deleted} items!`,
        message: `Freed approximately ${formatBytes(totalSize)}`,
      });

      // Refresh the list
      await loadData();
    } catch (error) {
      await showToast({
        style: Toast.Style.Failure,
        title: "Cleanup failed",
        message: String(error),
      });
    }
  };

  const filteredItems =
    selectedCategory === "all" ? items : items.filter((item) => item.category === selectedCategory);

  const totalSize = filteredItems.reduce((sum, item) => sum + item.size, 0);
  const nodeModulesCount = items.filter((i) => i.category === "node_modules").length;
  const cacheCount = items.filter((i) => i.category === "cache").length;
  const dockerCount = items.filter((i) => i.category === "docker").length;
  const xcodeCount = items.filter((i) => i.category === "xcode").length;

  const getCategoryIcon = (category: CleanCategory) => {
    switch (category) {
      case "node_modules":
        return "📦";
      case "cache":
        return "🗑️";
      case "docker":
        return "🐳";
      case "xcode":
        return "🔨";
      default:
        return "📁";
    }
  };

  const getCategoryColor = (category: CleanCategory): Color => {
    switch (category) {
      case "node_modules":
        return Color.Green;
      case "cache":
        return Color.Orange;
      case "docker":
        return Color.Blue;
      case "xcode":
        return Color.Purple;
      default:
        return Color.SecondaryText;
    }
  };

  return (
    <List
      isLoading={isLoading}
      navigationTitle="Quick Clean"
      searchBarPlaceholder="Search cleanable items..."
      searchBarAccessory={
        <List.Dropdown
          tooltip="Select Category"
          value={selectedCategory}
          onChange={(newValue) => setSelectedCategory(newValue as CleanCategory | "all")}
        >
          <List.Dropdown.Item title={`All (${items.length} items)`} value="all" />
          <List.Dropdown.Item title={`📦 node_modules (${nodeModulesCount})`} value="node_modules" />
          <List.Dropdown.Item title={`🗑️ Caches (${cacheCount})`} value="cache" />
          <List.Dropdown.Item title={`🐳 Docker (${dockerCount})`} value="docker" />
          <List.Dropdown.Item title={`🔨 Xcode (${xcodeCount})`} value="xcode" />
        </List.Dropdown>
      }
    >
      <List.Section title={`${filteredItems.length} items • ${formatBytes(totalSize)} total`}>
        {filteredItems.map((item, index) => {
          const emoji = getCategoryIcon(item.category);
          const info = getItemInfo(item.name, item.category);

          return (
            <List.Item
              key={item.path}
              icon={emoji}
              title={item.name}
              subtitle={info.description}
              accessories={[
                {
                  tag: {
                    value: getSafetyBadge(info.safetyLevel),
                    color: info.safetyLevel === "safe" ? Color.Green : info.safetyLevel === "caution" ? Color.Orange : Color.Red,
                  },
                },
                {
                  text: formatBytes(item.size),
                },
                {
                  text: `#${index + 1}`,
                },
              ]}
              actions={
                <ActionPanel>
                  <ActionPanel.Section title="Information">
                    <Action.Push
                      title="Show Detailed Info"
                      icon={Icon.Info}
                      target={<ItemDetailView item={item} category={item.category} onDelete={loadData} />}
                      shortcut={{ modifiers: ["cmd"], key: "i" }}
                    />
                  </ActionPanel.Section>
                  <ActionPanel.Section title="Clean">
                    <Action
                      title="Delete This Item"
                      icon={Icon.Trash}
                      style={Action.Style.Destructive}
                      onAction={() => cleanItem(item)}
                      shortcut={{ modifiers: ["ctrl"], key: "x" }}
                    />
                    <Action
                      title={`Delete All ${item.category}`}
                      icon={Icon.Trash}
                      style={Action.Style.Destructive}
                      onAction={() => cleanAll(item.category)}
                      shortcut={{ modifiers: ["ctrl", "shift"], key: "x" }}
                    />
                  </ActionPanel.Section>
                  <ActionPanel.Section title="View">
                    <Action.ShowInFinder path={item.path} />
                    <Action.CopyToClipboard title="Copy Path" content={item.path} />
                  </ActionPanel.Section>
                  <ActionPanel.Section title="Refresh">
                    <Action title="Rescan" icon={Icon.ArrowClockwise} onAction={loadData} />
                  </ActionPanel.Section>
                </ActionPanel>
              }
            />
          );
        })}
      </List.Section>

      {filteredItems.length === 0 && !isLoading && (
        <List.EmptyView
          icon="✨"
          title="Nothing to clean!"
          description={
            selectedCategory === "all"
              ? "Your system is clean, or try rescanning"
              : `No ${selectedCategory} found, or try rescanning`
          }
          actions={
            <ActionPanel>
              <Action title="Rescan" icon={Icon.ArrowClockwise} onAction={loadData} />
            </ActionPanel>
          }
        />
      )}
    </List>
  );
}

