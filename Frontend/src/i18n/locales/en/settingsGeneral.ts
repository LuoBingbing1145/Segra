/** Settings page shell, account, preferences, menu customization and advanced settings. */
export const settingsGeneral = {
  // Settings page shell and section navigation
  'settings.title': 'Settings',
  'settings.nav.account': 'Account',
  'settings.nav.recording': 'Recording',
  'settings.nav.clips': 'Clips',
  'settings.nav.storage': 'Storage',
  'settings.nav.games': 'Games',
  'settings.nav.preferences': 'Preferences',
  'settings.nav.advanced': 'Advanced',

  // Account: sign in, registration and profile
  'settings.account.error.wrongCredentials': 'Wrong email or password.',
  'settings.account.error.emailNotConfirmed':
    'Confirm your email first. Check your inbox for the link.',
  'settings.account.error.alreadyRegistered':
    'An account with this email already exists. Try signing in instead.',
  'settings.account.error.passwordMismatch': 'Passwords do not match.',
  'settings.account.error.passwordTooShort': 'Password must be at least 6 characters.',
  'settings.account.confirmEmail': 'Check your email to confirm your account, then log in.',
  'settings.account.title.signIn': 'Sign In',
  'settings.account.lastUsed': 'Last used',
  'settings.account.discord.waitingForBrowser': 'Waiting for your browser...',
  'settings.account.discord.connecting': 'Connecting...',
  'settings.account.discord.continue': 'Continue with Discord',
  'settings.account.discord.finishInBrowser': 'Finish signing in with Discord in your browser.',
  'settings.account.cancel': 'Cancel',
  'settings.account.divider.orEmail': 'Or Use Email',
  'settings.account.email': 'Email',
  'settings.account.password': 'Password',
  'settings.account.signInWithEmail': 'Sign In with Email',
  'settings.account.noAccount': "Don't have an account?",
  'settings.account.createOne': 'Create one',
  'settings.account.confirmPassword': 'Confirm Password',
  'settings.account.createAccount': 'Create Account',
  'settings.account.haveAccount': 'Already have an account?',
  'settings.account.signIn': 'Sign in',
  'settings.account.avatarAlt': "{username}'s avatar",
  'settings.account.authenticatedUser': 'Authenticated User',
  'settings.account.logout': 'Logout',
  'settings.account.profileLoadError': "Couldn't load your profile. {message}",
  'settings.account.unknownError': 'Unknown error.',

  // Preferences
  'settings.preferences.app.title': 'App',
  'settings.preferences.language': 'Language',
  'settings.preferences.runOnStartup': 'Run on Startup',
  'settings.preferences.startup.off': "Don't Start",
  'settings.preferences.startup.minimized': 'Start Minimized',
  'settings.preferences.startup.normal': 'Start as Normal Window',
  'settings.preferences.closeButton': 'Close Button',
  'settings.preferences.closeButton.keepRunning': 'Keep Running in Background',
  'settings.preferences.closeButton.minimizeToTray': 'Minimize to Tray',
  'settings.preferences.closeButton.closeApp': 'Close App',
  'settings.preferences.soundEffectsVolume': 'Sound Effects Volume',
  'settings.preferences.discord.title': 'Discord Rich Presence',
  'settings.preferences.discord.description':
    'Shows the game you are recording on your Discord profile. It is one way to support Segra, since friends who see it can find the app.',
  'settings.preferences.interface.title': 'Interface',
  'settings.preferences.showGameCovers.label': 'Show Game Covers',
  'settings.preferences.showGameCovers.description':
    'Shows cover art on the recording card and the game integration cards.',
  'settings.preferences.showLiveSessionCard.label': 'Show Session Being Recorded',
  'settings.preferences.showLiveSessionCard.description':
    'Shows the session being recorded first in Full Sessions so you can watch and clip it before the recording stops.',
  'settings.preferences.showAudioWaveform.label': 'Show Audio Waveform',
  'settings.preferences.showAudioWaveform.description':
    'Draws the audio waveform along the video editor timeline.',
  'settings.preferences.showBookmarksInFullscreen.label': 'Show Bookmarks in Fullscreen',
  'settings.preferences.showBookmarksInFullscreen.description':
    'Shows bookmarks above the seek bar in the fullscreen video player.',
  'settings.preferences.showNewBadge.label': 'Show New Badge',
  'settings.preferences.showNewBadge.description.before':
    "Marks sessions and replays from the last hour that you haven't opened yet with a",
  'settings.preferences.showNewBadge.description.after': 'badge.',
  'settings.preferences.showNewBadge.badge': 'NEW',
  'settings.preferences.confirmBeforeDeleting.label': 'Confirm Before Deleting',
  'settings.preferences.confirmBeforeDeleting.description':
    'Asks before videos, recovered recordings or game paths are deleted.',
  'settings.preferences.showClipTools.label': 'Show Clip Tools on Clips and Highlights',
  'settings.preferences.showClipTools.description':
    'Shows the Create Clip and Add Segment buttons when watching a clip or highlight.',
  'settings.preferences.showVideoNavigation.label': 'Show Previous and Next Video',
  'settings.preferences.showVideoNavigation.description.before': 'Shows the',
  'settings.preferences.showVideoNavigation.description.between': 'and',
  'settings.preferences.showVideoNavigation.description.after':
    'buttons in the video player to go to the previous or next video in the list.',

  // Menu customization
  'settings.menuCustomization.title': 'Sidebar Menu',
  'settings.menuCustomization.description':
    "Drag to reorder. Pick which page opens on launch. Hide items you don't use.",
  'settings.menuCustomization.dragToReorder': 'Drag to reorder',
  'settings.menuCustomization.forceShownTooltip':
    'Still shown in the sidebar because it has videos',
  'settings.menuCustomization.openOnLaunch': 'Open on Launch',
  'settings.menuCustomization.hiddenCantOpenOnLaunch': "Hidden Pages Can't Open on Launch",
  'settings.menuCustomization.alwaysShown': 'Always Shown',
  'settings.menuCustomization.hideFromSidebar': 'Hide from Sidebar',
  'settings.menuCustomization.showInSidebar': 'Show in Sidebar',

  // Advanced settings
  'settings.advanced.updates.title': 'Updates',
  'settings.advanced.flatpak.before':
    'Segra updates automatically through Flatpak. To update now, run',
  'settings.advanced.flatpak.after': 'or use your software center.',
  'settings.advanced.updateChannel': 'Update Channel',
  'settings.advanced.channel.stable': 'Stable',
  'settings.advanced.channel.beta': 'Beta',
  'settings.advanced.obsVersion': 'OBS Version',
  'settings.advanced.obsVersion.automatic': 'Automatic',
  'settings.advanced.obsVersion.betaSuffix': ' (Beta)',
  'settings.advanced.checkForUpdates': 'Check for Updates',
  'settings.advanced.viewReleaseNotes': 'View Release Notes',
  'settings.advanced.showReleaseNotes': 'Show release notes',
  'settings.advanced.showReleaseNotes.description': "Opens what's new after Segra updates.",
  'settings.advanced.onlineFeatures': 'Online Features',
  'settings.advanced.airplaneMode': 'Airplane Mode',
  'settings.advanced.airplaneMode.description': 'Signs you out and hides uploading and sharing.',
  'settings.advanced.docs': 'Docs',
  'settings.advanced.logs': 'Logs',

  // First sign-in: profile setup modal
  'settings.profileSetup.error.usernameMin': 'Username must be at least 3 characters',
  'settings.profileSetup.error.usernameMax': 'Username must be less than 20 characters',
  'settings.profileSetup.error.usernameChars':
    'Username can only contain letters, numbers, underscores and hyphens',
  'settings.profileSetup.error.avatarType': 'Avatar must be a JPEG, PNG, GIF, or WebP image',
  'settings.profileSetup.error.avatarSize': 'Avatar must be less than 5MB',
  'settings.profileSetup.error.usernameTaken': 'This username is already taken',
  'settings.profileSetup.error.updateFailed': 'Failed to update profile',
  'settings.profileSetup.title': 'Set Up Your Profile',
  'settings.profileSetup.avatarPreview': 'Avatar preview',
  'settings.profileSetup.avatar': 'Avatar',
  'settings.profileSetup.chooseUsername': 'Choose your username',
  'settings.profileSetup.usernamePlaceholder': 'Username',
  'settings.profileSetup.continue': 'Continue',

  // Release notes modal
  'settings.releaseNotes.decodeError': 'Error decoding content',
  'settings.releaseNotes.relative.justNow': 'just now',
  'settings.releaseNotes.relative.minutes': '{count}m ago',
  'settings.releaseNotes.relative.hours': '{count}h ago',
  'settings.releaseNotes.relative.days': '{count}d ago',
  'settings.releaseNotes.relative.weeks': '{count}w ago',
  'settings.releaseNotes.relative.months': '{count}mo ago',
  'settings.releaseNotes.relative.years': '{count}y ago',
  'settings.releaseNotes.channel.beta': 'Beta',
  'settings.releaseNotes.title': "What's New",
  'settings.releaseNotes.subtitle.since': 'Updates since v{version}',
  'settings.releaseNotes.subtitle.browse': 'Browse recent releases from Segra',
  'settings.releaseNotes.close': 'Close',
  'settings.releaseNotes.upToDate.title': "You're up to date!",
  'settings.releaseNotes.upToDate.description':
    'You are on the latest version of Segra. Check back after the next release for new changes.',
  'settings.releaseNotes.empty.title': 'No release notes available',
  'settings.releaseNotes.empty.description':
    'We could not find any release notes to display right now.',
  'settings.releaseNotes.latest': 'Latest',
  'settings.releaseNotes.showingCount': 'Showing {count} release(s)',
  'settings.releaseNotes.viewOnGithub': 'View on GitHub',
} as const;
