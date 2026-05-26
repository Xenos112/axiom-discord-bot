import type { Message } from 'discord.js';
import { createBanTool } from './ban.js';
import { createUnbanTool } from './unban.js';
import { createTimeoutTool } from './timeout.js';
import { createRemoveTimeoutTool } from './remove-timeout.js';
import { createDeleteMessagesTool } from './delete-messages.js';
import { createWarnTool } from './warn.js';
import { createCreateRoleTool } from './create-role.js';
import { createDeleteRoleTool } from './delete-role.js';
import { createAssignRoleTool } from './assign-role.js';
import { createRemoveRoleTool } from './remove-role.js';
import { createMemberInfoTool } from './member-info.js';
import { createReadMessagesTool } from './read-messages.js';
import { createSearchRolesTool } from './search-roles.js';
import { createSearchMembersTool } from './search-members.js';
import { createSearchChannelsTool } from './search-channels.js';
import { createCreateChannelTool } from './create-channel.js';
import { createDeleteChannelTool } from './delete-channel.js';
import { createEditChannelTool } from './edit-channel.js';
import { createPinMessageTool } from './pin-message.js';
import { createUnpinMessageTool } from './unpin-message.js';
import { createManagePermissionsTool } from './manage-permissions.js';
import { createMoveChannelTool } from './move-channel.js';
import { createGetRoomsTool } from './get-rooms.js';
import { createGetCategoriesTool } from './get-categories.js';

export function createTools(message: Message<true>) {
  const guild = message.guild!;
  return {
    banUser: createBanTool(guild),
    unbanUser: createUnbanTool(guild),
    timeoutUser: createTimeoutTool(guild),
    removeTimeout: createRemoveTimeoutTool(guild),
    deleteMessages: createDeleteMessagesTool(message),
    warnUser: createWarnTool(guild),
    createRole: createCreateRoleTool(guild),
    deleteRole: createDeleteRoleTool(guild),
    assignRole: createAssignRoleTool(guild),
    removeRole: createRemoveRoleTool(guild),
    getMemberInfo: createMemberInfoTool(guild),
    readMessages: createReadMessagesTool(message),
    searchRoles: createSearchRolesTool(guild),
    searchMembers: createSearchMembersTool(guild),
    searchChannels: createSearchChannelsTool(guild),
    createChannel: createCreateChannelTool(guild),
    deleteChannel: createDeleteChannelTool(guild),
    editChannel: createEditChannelTool(guild),
    pinMessage: createPinMessageTool(guild),
    unpinMessage: createUnpinMessageTool(guild),
    managePermissions: createManagePermissionsTool(guild),
    moveChannel: createMoveChannelTool(guild),
    getRooms: createGetRoomsTool(guild),
    getCategories: createGetCategoriesTool(guild),
  };
}