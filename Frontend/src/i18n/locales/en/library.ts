/** Media library: content cards, content pages, filters, empty states, and session/clip/highlight pages. */
export const library = {
  // Page titles (Pages/sessions|clips|highlights|replay-buffer)
  'library.page.sessions': 'Full Sessions',
  'library.page.clips': 'Clips',
  'library.page.highlights': 'Highlights',
  'library.page.replayBuffer': 'Replay Buffer',

  // Sorting and filters (ContentFilters, ContentPage)
  'library.sort.newest': 'Newest',
  'library.sort.oldest': 'Oldest',
  'library.sort.size': 'Size',
  'library.sort.duration': 'Duration',
  'library.sort.game': 'Game',
  'library.sort.gameAZ': 'Game A–Z',
  'library.filter.allGames': 'All games',
  'library.game.manualRecording': 'Manual Recording',
  'library.game.imported': 'Imported',
  'library.game.unknown': 'Unknown',

  // Content page (ContentPage)
  'library.contentPage.import': 'Import',
  'library.contentPage.selected': '{count} Selected',
  'library.contentPage.merge': 'Merge',
  'library.contentPage.mergeSlow': 'Merge (slow)',
  'library.contentPage.delete': 'Delete',
  'library.contentPage.cancel': 'Cancel',
  'library.deleteMany.title': 'Delete {count} items?',
  'library.deleteMany.description':
    'Are you sure you want to permanently delete the selected {count} items?\n\nThis action cannot be undone.',
  'library.merge.hintSelect': 'Select at least two to merge',
  'library.merge.hintSlowSessions':
    'These were recorded with different video or audio settings. Merging them would mean re-encoding, which takes too long for full sessions.',
  'library.merge.hintSlowClips':
    'These were recorded with different video settings, so they get re-encoded with your clip settings.',

  // Content cards (ContentCard)
  'library.card.untitled': 'Untitled',
  'library.card.thumbnailAlt': 'thumbnail',
  'library.card.newBadge': 'NEW',
  'library.card.matches': '{count} matches',
  'library.card.moving': 'Moving...',
  'library.card.waitingToMove': 'Waiting to move',
  'library.card.compressing': 'Compressing...',
  'library.card.compressDone': 'Done!',
  'library.card.compressSkipped': 'Skipped',
  'library.card.compressError': 'Error',
  'library.card.killsAria': '{count} kills',
  'library.card.deathsAria': '{count} deaths',
  'library.card.goalsAria': '{count} goals',
  'library.card.menu.upload': 'Upload',
  'library.card.menu.copy': 'Copy',
  'library.card.menu.creatingHighlight': 'Creating Highlight...',
  'library.card.menu.createHighlight': 'Create Highlight',
  'library.card.menu.noHighlights': 'No Highlights',
  'library.card.menu.rename': 'Rename',
  'library.card.menu.openFileLocation': 'Open File Location',
  'library.card.menu.compress': 'Compress',
  'library.card.menu.delete': 'Delete',

  // Card deletion confirmation (ContentCard)
  'library.deleteTitle.session': 'Delete session?',
  'library.deleteTitle.buffer': 'Delete buffer?',
  'library.deleteTitle.clip': 'Delete clip?',
  'library.deleteTitle.highlight': 'Delete highlight?',
  'library.deleteConfirm.before': 'Are you sure you want to permanently delete ',
  'library.deleteConfirm.after': '?',
  'library.deleteConfirm.irreversible': 'This action cannot be undone.',

  // Match results (ContentCard)
  'library.matchResult.win': 'Win',
  'library.matchResult.loss': 'Loss',
  'library.matchResult.draw': 'Draw',

  // Empty states (EmptyLibraryState)
  'library.empty.changeCaptureMode': 'Change capture mode',
  'library.empty.noSessions': 'No sessions yet',
  'library.empty.sessionInBufferMode':
    'Your capture mode is Replay Buffer, so games are not saved as full sessions. Moments you save show up under Replay Buffer.',
  'library.empty.sessionAutoRecordOn':
    'Start a game and Segra records it in the background. The whole session shows up here when you close the game.',
  'library.empty.sessionAutoRecordOff':
    'Auto-record is off, so a game is only recorded when you start the recording yourself.',
  'library.empty.sessionHotkeyBefore': ' Press ',
  'library.empty.sessionHotkeyAfter': ' to start or stop a recording.',
  'library.empty.noReplayBuffers': 'No replay buffers yet',
  'library.empty.bufferOff':
    'The replay buffer is off. Switch your capture mode to Replay Buffer or Hybrid to save the last moments of a game with a hotkey.',
  'library.empty.bufferHotkeyBefore': 'While you play, Segra keeps the last ',
  'library.empty.bufferHotkeyMiddle': ' in memory. Press ',
  'library.empty.bufferHotkeyAfter': ' to save it here.',
  'library.empty.bufferNoHotkey':
    'While you play, Segra keeps the last {length} in memory. Turn on the Save Replay Buffer hotkey to save it here.',
  'library.empty.setUpHotkeys': 'Set up hotkeys',
  'library.empty.noClips': 'No clips yet',
  'library.empty.clipsGuide':
    'Open a recording, press Add Segment to mark the moment you want, then press Create Clip.',
  'library.empty.highlightsOff': 'Highlights are off',
  'library.empty.highlightsOffGuide':
    'Turn them on to join the kills and goals from a match into one video.',
  'library.empty.openHighlightSettings': 'Open highlight settings',
  'library.empty.noHighlights': 'No highlights yet',
  'library.empty.highlightsAutoOn':
    "In supported games, Segra bookmarks your kills and goals and joins them into one video when the recording ends. You can also choose Create Highlight in a session's menu.",
  'library.empty.highlightsAutoOff':
    "Choose Create Highlight in a session's menu to join its kills and goals into one video.",

  // Segment card (SegmentCard)
  'library.segment.deleteTitle': 'Delete segment?',
  'library.segment.deleteDescription':
    'Remove this segment from the clip? This action cannot be undone.',
  'library.segment.thumbnailAlt': 'Segment',
  'library.segment.noThumbnail': 'No thumbnail',
  'library.segment.audioAria': 'Segment audio',

  // AI highlight progress card (AiContentCard)
  'library.aiCard.creatingHighlight': 'Creating Highlight',
} as const;
