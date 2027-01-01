const en = {
  lang: 'English',

  home_tagline: 'Where conversations meet, serverlessly.',
  home_description:
    'Spin up a private video room in seconds. Pure peer-to-peer WebRTC — no accounts, no servers, no middlemen. Just you, your people, and a six-letter code.',
  home_your_name: 'Your name',
  home_host: 'Host new meeting',
  home_or_join: 'or join',
  home_meeting_code: 'Meeting code',
  home_meeting_code_placeholder: 'ABCXYZ',
  home_join: 'Join',
  home_name_required_hint: 'Enter your name to host or join.',
  home_error_name: 'Please enter your name.',
  home_error_code: 'Meeting code must be 6 letters.',
  home_footnote: 'Peer-to-peer via WebRTC. No accounts, no servers.',

  seo_title: 'Free Video Calls, No Sign-Up or Download | Rendezvous',
  seo_description:
    'Start a free video call in your browser. No account, no download, no time limit. Share a link or six-letter code and connect peer-to-peer over WebRTC.',

  landing_how_title: 'How to start a free video call',
  landing_how_1_title: 'Enter your name',
  landing_how_1_body:
    'That is the whole sign-up. There is no account to create and nothing to install.',
  landing_how_2_title: 'Host a meeting',
  landing_how_2_body:
    'Choose “Host new meeting” and allow your camera and microphone. You get a six-letter meeting code right away.',
  landing_how_3_title: 'Share the link',
  landing_how_3_body:
    'Send the invite link or the code. Your guests open it in their browser and join.',
  landing_features_title: 'Online video meetings without the setup',
  landing_no_signup_title: 'No sign-up, no download',
  landing_no_signup_body:
    'Rendezvous runs in any modern browser with WebRTC, on a computer, phone or tablet. Guests don’t need an account either.',
  landing_free_title: 'Free, with no time limit',
  landing_free_body: 'There is no paid plan and no timer that ends your call.',
  landing_p2p_title: 'Peer-to-peer video',
  landing_p2p_body:
    'Audio, video and chat travel through the host’s browser instead of a company’s meeting server.',
  landing_group_title: 'Group calls and chat',
  landing_group_body:
    'Everyone appears in a grid that arranges itself. People who join late can read the earlier chat messages.',
  landing_private_title: 'No recordings',
  landing_private_body:
    'Meetings are not recorded, and the chat history is gone once the host ends the meeting.',
  landing_open_title: 'Open source',
  landing_open_body:
    'The code is on GitHub under the MIT license. You can read it, or host your own copy on any static site.',
  landing_faq_title: 'Questions about Rendezvous',
  landing_faq_free_q: 'Is Rendezvous really free?',
  landing_faq_free_a:
    'Yes. There is no paid plan and no time limit on meetings. The browsers in the call do most of the work, so the site costs very little to run.',
  landing_faq_size_q: 'How many people can join a meeting?',
  landing_faq_size_a:
    'There is no fixed limit. The host’s browser forwards everyone’s video, so the host’s upload speed and computer decide how many people fit. It works best for small groups.',
  landing_faq_secure_q: 'Are video calls encrypted?',
  landing_faq_secure_a:
    'Yes. WebRTC encrypts audio, video and chat between each guest and the host. If a network blocks direct connections, a TURN relay passes the encrypted traffic along without being able to read it. Anyone who has the code can join, so share it only with people you want in the call.',
  landing_faq_zoom_q: 'Is Rendezvous an alternative to Zoom or Google Meet?',
  landing_faq_zoom_a:
    'For quick calls and small group meetings, yes. Nobody needs an account or an app. It has no screen sharing, recording or phone dial-in, so use one of those services if you need them.',
  landing_faq_host_q: 'What happens when the host leaves?',
  landing_faq_host_a:
    'The meeting ends for everyone, because the host’s browser carries the call. Host from the device with the most stable connection.',
  landing_languages: 'Rendezvous in other languages',

  footer_author: 'Author',
  footer_github: 'GitHub',
  footer_feedback: 'Feedback',

  meeting_invalid_code: 'Invalid meeting code',
  meeting_back_home: 'Back to home',
  meeting_join_title: 'Join meeting',
  meeting_enter_name: 'Please enter your name to continue.',
  meeting_your_name: 'Your name',
  meeting_join: 'Join',

  meeting_preparing: 'Preparing your camera and microphone…',
  meeting_starting: 'Starting meeting…',
  meeting_joining: 'Joining meeting…',

  meeting_dismiss_warning: "Dismiss warning",
  meeting_turn_unavailable: "Extra connection support is currently unavailable. Some people may have trouble joining or sharing audio and video. To improve your chances of connecting, ask everyone to try a different network, such as home Wi-Fi instead of a work or public network, and turn off their VPN if possible. Then rejoin the meeting.",

  meeting_error_title: 'Couldn’t join the meeting',
  meeting_error_default: 'An error occurred.',
  meeting_error_unavailable_id:
    'This meeting code is already in use. Try another.',
  meeting_error_peer_unavailable: 'Meeting not found.',
  meeting_error_start: 'Failed to start meeting.',

  meeting_ended_host: 'The host ended the meeting',
  meeting_ended_self: 'You left the meeting',
  meeting_ended_kicked: 'You were removed from the meeting by the host',

  feedback_title: 'How was your meeting?',
  feedback_good: 'Good',
  feedback_bad: 'Bad',
  feedback_comment_placeholder: 'Any comments? (optional)',
  feedback_github_hint: 'Your comment will open a GitHub discussion in a new tab.',
  feedback_submit: 'Submit',
  feedback_thanks: 'Thanks for your feedback!',

  meeting_share_invite_aria: 'Share invite',
  meeting_person: 'person',
  meeting_people: 'people',

  meeting_end_for_everyone: 'End meeting for everyone?',
  meeting_leave_title: 'Leave meeting?',
  meeting_end_for_everyone_body:
    'You are the host. Ending the meeting will disconnect everyone.',
  meeting_leave_body: 'You will be disconnected from this meeting.',
  meeting_cancel: 'Cancel',
  meeting_end: 'End meeting',
  meeting_leave: 'Leave',

  chat_title: 'Chat',
  chat_close: 'Close chat',
  chat_send: 'Send message',
  chat_emoji: 'Insert emoji',
  chat_placeholder: 'Message…',
  chat_empty: 'No messages yet.',
  chat_you: 'You',
  chat_system_joined: (name: string) => `${name} joined`,
  chat_system_left: (name: string) => `${name} left`,

  controls_mute: 'Mute',
  controls_unmute: 'Unmute',
  controls_stop_video: 'Stop video',
  controls_start_video: 'Start video',
  controls_chat: 'Chat',
  controls_share: 'Share invite',
  controls_participants: 'Participants',
  controls_leave: 'Leave',

  participants_title: 'Participants',
  participants_close: 'Close participants',
  participants_host: 'Host',
  participants_you: 'You',
  participants_kick: 'Remove from meeting',
  participants_kick_confirm_title: 'Remove participant?',
  participants_kick_confirm_body: (name: string) =>
    `${name} will be removed from this meeting.`,
  participants_kick_confirm: 'Remove',
  participants_system_kicked: (name: string) => `${name} was removed`,

  rail_resize: 'Resize panels',

  share_title: 'Invite others',
  share_meeting_code: 'Meeting code',
  share_copy_code: 'Copy code',
  share_copy_link: 'Copy link',
  share_copied: 'Copied',
  share_invite_link: 'Invite link',
  share_via: 'Share via',
  share_more: 'More…',
  share_more_aria: 'More sharing options',
  share_done: 'Done',
  share_on: (network: string) => `Share on ${network}`,
  share_subject: 'Join my meeting',
  share_text: (code: string) => `Join my meeting (code: ${code})`,

  tile_you: '(you)',
  tile_host: 'Host',

  theme_switch_to: (mode: string) => `Switch to ${mode} mode`,
  theme_dark: 'dark',
  theme_light: 'light',

  language_change: 'Change language',
} as const;

export default en;
