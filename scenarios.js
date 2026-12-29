/**
 * 布鲁伊模拟微信视频通话 · 多场景剧本配置表
 * ------------------------------------------------------------
 * 以后新增任何互动主题（如：表扬去幼儿园、乖乖刷牙睡觉、周末游乐园）：
 *   1. 用 scripts/clone_lines.py + deploy_audio.py 生成该场景的 MP3 放进 assets/audio/<场景id>/
 *   2. 在下方 scenarios 数组里复制并追加一个场景对象（直接复用现有 7 段动作视频，无需重拍！）
 *   3. 运行 scripts/publish_pages.ps1 一键更新离线缓存并推送上线，手机刷新即用！
 *
 * 可用通用动作键 (clip)：
 *   - idle    : 闭嘴微笑眨眼点头倾听
 *   - talk    : 开心自然聊天
 *   - wave    : 举爪左右热情挥手
 *   - excited : 双爪胸前拍手/张臂欢呼
 *   - curious : 歪头托爪好奇提问
 *   - turn    : 惊喜向右扭头回应远处来人
 *   - exit    : 挥手蹦下沙发向右跑出镜头，定格空客厅（非循环，用于结尾等霍曦手动挂断）
 */
window.BLUEY_CALL_CONFIG = {
  // 通用微信底层音效
  sfx: {
    ring: 'assets/audio/sfx_ringtone.mp3',
    conn: 'assets/audio/sfx_connect.mp3',
    hang: 'assets/audio/sfx_hangup.mp3',
  },

  // 通用 9:16 动作视频库（新增动作视频后在此登记一行即可被所有场景复用）
  videos: {
    idle:    { src: 'assets/video/clip_idle_listen.mp4',  loop: true },
    talk:    { src: 'assets/video/clip_talk_happy.mp4',   loop: true },
    wave:    { src: 'assets/video/clip_talk_wave.mp4',    loop: true },
    excited: { src: 'assets/video/clip_talk_excited.mp4', loop: true },
    curious: { src: 'assets/video/clip_talk_curious.mp4', loop: true },
    turn:    { src: 'assets/video/clip_turn_bingo.mp4',   loop: true },
    exit:    { src: 'assets/video/clip_exit_sofa.mp4',    loop: false, endBg: 'assets/img/bluey_call_empty_9x16.png' },
  },

  // 通话主题场景列表（>= 2 个场景时，准备页自动显示主题切换按钮；默认选中第一个）
  scenarios: [
    {
      id: 'bday4',
      title: '4岁生日快乐',
      subtitle: '8轮互动 · 商场祝福 + 宾果喊玩 + 霍曦挂断',
      callerName: '布鲁伊',
      avatar: 'assets/img/bluey_avatar.png',
      baseBg: 'assets/img/bluey_call_base_9x16.png',
      previewAudio: 'assets/audio/bday4/line_01_hello.mp3',
      exitClip: 'exit',
      steps: [
        {
          clip: 'wave',
          audio: 'assets/audio/bday4/line_01_hello.mp3',
          caption: '喂？霍曦！能看到我吗？我是布鲁伊呀！',
          pauseAfterMs: 3600,
        },
        {
          clip: 'curious',
          audio: 'assets/audio/bday4/line_02_mall.mp3',
          caption: '哇，霍曦今天看起来好精神呀！你现在在哪里呀，周围看起来好热闹哦！',
          pauseAfterMs: 4800,
        },
        {
          clip: 'excited',
          audio: 'assets/audio/bday4/line_03a_food.mp3',
          caption: '哈哈，真的呀！那你今天有没有吃到好吃的呀？我刚才和宾果吃了超级好吃的小点心呢！',
          pauseAfterMs: 4600,
        },
        {
          clip: 'talk',
          audio: 'assets/audio/bday4/line_03b_toys.mp3',
          caption: '听起来太棒啦！对了霍曦，你最喜欢的百变校巴、乐迪还有阿奇，今天乖不乖呀？',
          pauseAfterMs: 4500,
        },
        {
          clip: 'curious',
          audio: 'assets/audio/bday4/line_03c_spec.mp3',
          caption: '嘻嘻，我就知道！不过呢，我听说今天还是一个超级超级特别的日子哦！',
          pauseAfterMs: 2500,
        },
        {
          clip: 'excited',
          midClip: { atMs: 2100, clip: 'wave' },
          audio: 'assets/audio/bday4/line_04_bday.mp3',
          caption: '今天是霍曦四岁生日！祝霍曦四岁生日快乐，要天天开心哦！',
          pauseAfterMs: 4200,
        },
        {
          clip: 'idle',
          midClip: { atMs: 1550, clip: 'turn' },
          audio: 'assets/audio/bday4/line_05a_bingo.mp3',
          caption: '（远处宾果）：布鲁伊！快来一起玩百变校巴呀！',
          replyAudio: 'assets/audio/bday4/line_05b_reply.mp3',
          replyCaption: '来啦宾果！',
          pauseAfterMs: 450,
        },
        {
          clip: 'talk',
          audio: 'assets/audio/bday4/line_06_byeexit.mp3',
          caption: '哎呀霍曦，我这里信号突然有点不好啦，宾果也叫我去玩玩具了，手机我先放这里哦，霍曦记得点红色按钮挂电话，拜拜！',
          signalGlitch: true,
          waveAtMs: 4700,
          promptHangupAtMs: 6000,
          pauseAfterMs: 0,
        },
      ],
    },
  ],
};
