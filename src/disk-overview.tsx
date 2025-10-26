import { List, ActionPanel, Action, Icon, Color, Detail } from "@raycast/api";
import { useEffect, useState } from "react";
import { getDiskSpace, formatBytes, createProgressBar, getFunnyMessage } from "./utils/diskUtils";

export default function DiskOverview() {
  const [disks, setDisks] = useState(getDiskSpace());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const diskData = getDiskSpace();
    setDisks(diskData);
    setIsLoading(false);
  }, []);

  const refresh = () => {
    setIsLoading(true);
    const diskData = getDiskSpace();
    setDisks(diskData);
    setIsLoading(false);
  };

  return (
    <List isLoading={isLoading} navigationTitle="Disk Overview" searchBarPlaceholder="Search disks...">
      {disks.map((disk, index) => {
        const usageColor = disk.percentage > 85 ? Color.Red : disk.percentage > 70 ? Color.Orange : Color.Green;

        return (
          <List.Item
            key={index}
            icon={{ source: Icon.HardDrive, tintColor: usageColor }}
            title={disk.mountPoint}
            subtitle={disk.filesystem}
            accessories={[
              {
                text: `${formatBytes(disk.used)} / ${formatBytes(disk.total)}`,
              },
              {
                text: `${disk.percentage}%`,
                icon: {
                  source: Icon.Circle,
                  tintColor: usageColor,
                },
              },
            ]}
            actions={
              <ActionPanel>
                <Action.Push
                  title="View Details"
                  icon={Icon.Eye}
                  target={
                    <Detail
                      navigationTitle={`${disk.mountPoint} - Details`}
                      markdown={`
# ${disk.mountPoint}

${getFunnyMessage(disk.percentage)}

## Usage

${createProgressBar(disk.percentage, 25)}

## Stats

- **Total Space**: ${formatBytes(disk.total)}
- **Used Space**: ${formatBytes(disk.used)}
- **Available Space**: ${formatBytes(disk.available)}
- **Usage**: ${disk.percentage}%
- **Filesystem**: ${disk.filesystem}
- **Mount Point**: ${disk.mountPoint}
`}
                      actions={
                        <ActionPanel>
                          <Action.ShowInFinder path={disk.mountPoint} />
                          <Action.CopyToClipboard
                            title="Copy Path"
                            content={disk.mountPoint}
                          />
                          <Action title="Refresh" icon={Icon.ArrowClockwise} onAction={refresh} />
                        </ActionPanel>
                      }
                    />
                  }
                />
                <Action title="Refresh" icon={Icon.ArrowClockwise} onAction={refresh} />
                <Action.ShowInFinder path={disk.mountPoint} />
                <Action.CopyToClipboard
                  title="Copy Stats"
                  content={`${disk.mountPoint}: ${formatBytes(disk.used)} / ${formatBytes(disk.total)} (${disk.percentage}%)`}
                />
              </ActionPanel>
            }
          />
        );
      })}
    </List>
  );
}

