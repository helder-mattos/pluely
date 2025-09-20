import {
  Button,
  Popover,
  PopoverContent,
  PopoverTrigger,
  ScrollArea,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components";
import { useSettings } from "@/hooks";
import { SettingsIcon } from "lucide-react";
import { AlwaysOnTopToggle } from "./AlwaysOnTopToggle";
import { AppIconToggle } from "./AppIconToggle";
import { DeleteChats } from "./DeleteChats";
import { Disclaimer } from "./Disclaimer";
import { PluelyApiSetup } from "./PluelyApiSetup";
import { ScreenshotConfigs } from "./ScreenshotConfigs";
import { SystemPrompt } from "./SystemPrompt";
import { TitleToggle } from "./TitleToggle";
import { AIProviders } from "./ai-configs";
import { STTProviders } from "./stt-configs";

export const Settings = () => {
  const settings = useSettings();

  return (
    <Popover
      open={settings?.isPopoverOpen}
      onOpenChange={settings?.setIsPopoverOpen}
    >
      <PopoverTrigger asChild>
        <Button
          size="icon"
          aria-label="Open Settings"
          className="cursor-pointer [data-state=open]:bg-[red]"
          title="Open Settings"
        >
          <SettingsIcon className="h-4 w-4" />
        </Button>
      </PopoverTrigger>

      {/* Settings Panel */}
      <PopoverContent
        align="end"
        side="bottom"
        className="select-none w-screen h-[500px] p-0 border flex flex-col border-input/50"
        sideOffset={8}
      >
        <Tabs defaultValue="providers" className="w-full flex-1 flex flex-col min-h-0">
          <TabsList className="grid w-full grid-cols-3 shrink-0">
            <TabsTrigger value="providers">Providers</TabsTrigger>
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="data">Data Management</TabsTrigger>
          </TabsList>
          <TabsContent value="general" className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-6 space-y-6">

                {/* System Prompt */}
                <SystemPrompt {...settings} />

                {/* Screenshot Configs */}
                <ScreenshotConfigs {...settings} />

                {/* App Icon Toggle */}
                <AppIconToggle />

                {/* Always On Top Toggle */}
                <AlwaysOnTopToggle />

                {/* Title Toggle */}
                <TitleToggle />
              </div>
            </ScrollArea>
          </TabsContent>
          <TabsContent value="providers" className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-6 space-y-6">
                {/* Pluely API Setup */}
                <PluelyApiSetup />

                {/* AI Providers */}
                <AIProviders {...settings} />

                {/* STT Providers */}
                <STTProviders {...settings} />
              </div>
            </ScrollArea>
          </TabsContent>
          <TabsContent value="data" className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-6 space-y-6">
                {/* Delete Chats */}
                <DeleteChats {...settings} />

                <div className="pt-2 pb-6 flex items-center justify-center">
                  <a
                    href="https://www.srikanthnani.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground text-center font-medium"
                  >
                    🚀 Built by Srikanth Nani ✨
                  </a>
                </div>
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>

        {/* Disclaimer */}
        <div className="border-t border-input/50 shrink-0">
          <Disclaimer />
        </div>
      </PopoverContent>
    </Popover>
  );
};
