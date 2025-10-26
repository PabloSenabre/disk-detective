import { List, ActionPanel, Action, Icon, showToast, Toast, Color, confirmAlert, Alert } from "@raycast/api";
import { useEffect, useState } from "react";
import { scanCommonDirectories, formatBytes, getFileEmoji, FileItem } from "./utils/diskUtils";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

export default function AnalyzeDisk() {
  const [items, setItems] = useState<FileItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    await showToast({
      style: Toast.Style.Animated,
      title: "Scanning disk...",
      message: "This might take a few seconds",
    });

    try {
      const results = scanCommonDirectories();
      setItems(results);

      await showToast({
        style: Toast.Style.Success,
        title: "Scan complete!",
        message: `Found ${results.length} directories`,
      });
    } catch (error) {
      await showToast({
        style: Toast.Style.Failure,
        title: "Scan failed",
        message: String(error),
      });
    } finally {
      setIsLoading(false);
    }
  };

  const moveToTrash = async (item: FileItem) => {
    const confirmed = await confirmAlert({
      title: "Move to Trash?",
      message: `Are you sure you want to move "${item.name}" to trash?\n\nSize: ${formatBytes(item.size)}`,
      primaryAction: {
        title: "Move to Trash",
        style: Alert.ActionStyle.Destructive,
      },
    });

    if (!confirmed) return;

    try {
      await showToast({
        style: Toast.Style.Animated,
        title: "Moving to trash...",
      });

      await execAsync(`osascript -e 'tell application "Finder" to delete POSIX file "${item.path}"'`);

      await showToast({
        style: Toast.Style.Success,
        title: "Moved to trash!",
        message: `${item.name} (${formatBytes(item.size)})`,
      });

      // Refresh the list
      await loadData();
    } catch (error) {
      await showToast({
        style: Toast.Style.Failure,
        title: "Failed to move to trash",
        message: String(error),
      });
    }
  };

  const filteredItems = items.filter((item) => item.name.toLowerCase().includes(searchText.toLowerCase()));

  const totalSize = filteredItems.reduce((sum, item) => sum + item.size, 0);

  return (
    <List
      isLoading={isLoading}
      navigationTitle="Analyze Disk Usage"
      searchBarPlaceholder="Search files and folders..."
      onSearchTextChange={setSearchText}
      throttle
    >
      <List.Section title={`Top Space Hogs (${filteredItems.length} items • ${formatBytes(totalSize)} total)`}>
        {filteredItems.slice(0, 50).map((item, index) => {
          const emoji = getFileEmoji(item);
          const sizeColor = item.size > 5e9 ? Color.Red : item.size > 1e9 ? Color.Orange : Color.Blue;

          return (
            <List.Item
              key={item.path}
              icon={emoji}
              title={item.name}
              subtitle={item.path}
              accessories={[
                {
                  text: formatBytes(item.size),
                  icon: {
                    source: Icon.Circle,
                    tintColor: sizeColor,
                  },
                },
                {
                  text: `#${index + 1}`,
                },
              ]}
              actions={
                <ActionPanel>
                  <ActionPanel.Section title="Actions">
                    <Action.ShowInFinder path={item.path} />
                    <Action.OpenWith path={item.path} />
                    <Action.CopyToClipboard title="Copy Path" content={item.path} />
                  </ActionPanel.Section>
                  <ActionPanel.Section title="Danger Zone">
                    <Action
                      title="Move to Trash"
                      icon={Icon.Trash}
                      style={Action.Style.Destructive}
                      onAction={() => moveToTrash(item)}
                      shortcut={{ modifiers: ["ctrl", "shift"], key: "x" }}
                    />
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
          icon="🔍"
          title="No results found"
          description="Try adjusting your search or rescan the disk"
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

