// Channel settings
export const CHANNEL_PREFIX = "-";
export const CHANNEL_PURPOSE =
  "Temporary channel created by the Dash app. Use the buttons in the pinned message to close.";

// Labels
export const LABEL_CREATE = "Create a dash channel";
export const LABEL_CLOSE = "Close channel";
export const LABEL_BROADCAST_CLOSE = "Broadcast & close";
export const LABEL_EXPORT = "Export";
export const LABEL_EXPORT_WITH_FILES = "Export with files";
export const LABEL_AGENT_TASK = "AI Agent Task";

// App Home
export const APP_HOME_HEADING = "Dash: Temporary channels";
export const APP_HOME_DESCRIPTION =
  "Quickly spin up a temporary channel with the right people. \n\nTo create one, type `/dash` in any channel, or use the button below.";

// Welcome message
export const CREATOR_MSG_TEXT = "created this temporary channel";

// Origin channel notification
export const ORIGIN_MSG_TEXT = "New dash channel created";

// `/dash close` fallback
export const CLOSE_SUBCOMMAND = "close";
export const CLOSE_FALLBACK_TEXT =
  "Use the button below to close this channel. Only you can see this message.";

// Error messages
export const ERR_ARCHIVE_PERMISSION =
  "I don't have permission to archive this channel. A workspace admin will need to archive it manually.";
export const ERR_CHANNEL_SETUP =
  "There was an issue setting up this channel fully. Some users may need to be invited manually.";
export const ERR_CLOSE_NOT_DASH =
  "`/dash close` only works in channels created by Dash. To archive this channel, use the channel name → Settings → Archive channel.";
