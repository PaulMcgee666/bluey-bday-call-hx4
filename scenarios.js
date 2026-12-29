/**
 * 模拟微信视频通话 · 跨角色多场景剧本配置表
 * ------------------------------------------------------------
 * 支持 URL 参数 ?sc=<场景id> 纯净直达单个角色场景（自动隐藏主题切换条、只按需加载当前场景资源）；
 * 不带参数访问根网址时，默认显示全部主题胶囊供家长自由切换。
 *
 * 场景字段说明：
 *   - callerName / kidName : 来电昵称与引导文案中的孩子称呼
 *   - startBg / baseBg     : 刚接通瞬间的舞台底图（可选，默认 baseBg）与常规舞台底图
 *   - startClip / idleClip : 开局预备动作（可选，默认 idleClip）与默认倾听循环动作
 *   - ringAudio / ringTitle: 专属来电彩铃音频（可选，默认通用铃声）与微信 8.0.x 彩铃胶囊标题
 *   - steps[*]             : 支持 clip、midClip / midClips[{atMs, clip}]、pauseClip、promptHangupAtMs
 */
window.BLUEY_CALL_CONFIG = {
  // 通用微信底层音效
  sfx: {
    ring: 'assets/audio/sfx_ringtone.mp3',
    conn: 'assets/audio/sfx_connect.mp3',
    hang: 'assets/audio/sfx_hangup.mp3',
  },

  // 通用 9:16 动作视频库（前端仅按当前场景实际引用按需挂载）
  videos: {
    // 布鲁伊 · 客厅通用 7 件套
    idle:    { src: 'assets/video/clip_idle_listen.mp4',  loop: true },
    talk:    { src: 'assets/video/clip_talk_happy.mp4',   loop: true },
    wave:    { src: 'assets/video/clip_talk_wave.mp4',    loop: true },
    excited: { src: 'assets/video/clip_talk_excited.mp4', loop: true },
    curious: { src: 'assets/video/clip_talk_curious.mp4', loop: true },
    turn:    { src: 'assets/video/clip_turn_bingo.mp4',   loop: true },
    exit:    { src: 'assets/video/clip_exit_sofa.mp4',    loop: false, endBg: 'assets/img/bluey_call_empty_9x16.png' },

    // 迪迦奥特曼 · 野外飞燕号连线精品 13 件套
    tiga_back_hover:     { src: 'assets/video/clip_tiga_back_hover.mp4',     loop: true },
    tiga_open_turn:      { src: 'assets/video/clip_tiga_open_turn.mp4',      loop: false, nextClip: 'tiga_talk_steady' },
    tiga_idle_calm:      { src: 'assets/video/clip_tiga_idle_calm.mp4',      loop: true },
    tiga_idle_attentive: { src: 'assets/video/clip_tiga_idle_attentive.mp4', loop: true },
    tiga_talk_steady:    { src: 'assets/video/clip_tiga_talk_steady.mp4',    loop: true },
    tiga_talk_reassure:  { src: 'assets/video/clip_tiga_talk_reassure.mp4',  loop: true },
    tiga_talk_instruct:  { src: 'assets/video/clip_tiga_talk_instruct.mp4',  loop: true },
    tiga_hero_oath:      { src: 'assets/video/clip_tiga_hero_oath.mp4',      loop: true },
    tiga_hero_beam:      { src: 'assets/video/clip_tiga_hero_beam.mp4',      loop: true },
    tiga_hero_fistbump:  { src: 'assets/video/clip_tiga_hero_fistbump.mp4',  loop: true },
    tiga_blue_to_red:    { src: 'assets/video/clip_tiga_blue_to_red.mp4',    loop: false, nextClip: 'tiga_red_farewell' },
    tiga_red_farewell:   { src: 'assets/video/clip_tiga_red_farewell.mp4',   loop: true },
    tiga_fly_away:       { src: 'assets/video/clip_tiga_fly_away.mp4',       loop: false, endBg: 'assets/img/tiga_field_empty_9x16.png' },
  },

  // 通话主题场景列表（>= 2 个场景且未带 ?sc= 参数时，准备页自动展示主题切换按钮）
  scenarios: [
    {
      id: 'bday4',
      title: '4岁生日快乐',
      subtitle: '8轮互动 · 商场祝福 + 宾果喊玩 + 霍曦挂断',
      callerName: '布鲁伊',
      kidName: '霍曦',
      avatar: 'assets/img/bluey_avatar.png',
      baseBg: 'assets/img/bluey_call_base_9x16.png',
      idleClip: 'idle',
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
    {
      id: 'tiga_dyc',
      title: '迪迦 · 邓亦宸',
      subtitle: '9轮互动 · 飞燕号连线 + 地震守护 + 光之碰拳',
      callerName: '迪迦奥特曼',
      kidName: '邓亦宸',
      avatar: 'assets/img/tiga_avatar.png',
      baseBg: 'assets/img/tiga_field_blue_9x16.png',
      startBg: 'assets/img/tiga_field_back_9x16.png',
      startClip: 'tiga_back_hover',
      idleClip: 'tiga_idle_calm',
      ringAudio: 'assets/audio/tiga_dyc/sfx_ring_tiga_op.mp3',
      ringTitle: '奇迹再现',
      previewAudio: 'assets/audio/tiga_dyc/line_01_open.mp3',
      exitClip: 'tiga_fly_away',
      steps: [
        {
          clip: 'tiga_back_hover',
          pauseClip: 'tiga_back_hover',
          audio: 'assets/audio/tiga_dyc/line_00_pilot.mp3',
          caption: '（飞燕号队员）：邓亦宸！这里是胜利队飞燕号！我们刚刚在野外看到迪迦奥特曼击退了怪兽，现在已经帮你连上线了！听得到吗？听得到请回答！',
          pauseAfterMs: 2800,
        },
        {
          clip: 'tiga_open_turn',
          pauseClip: 'tiga_idle_calm',
          audio: 'assets/audio/tiga_dyc/line_01_open.mp3',
          caption: '邓亦宸，能看到我吗？我是迪迦奥特曼。刚刚击退了一只怪兽，很高兴通过飞燕号的摄像头和你见面。',
          pauseAfterMs: 3800,
        },
        {
          clip: 'tiga_talk_steady',
          pauseClip: 'tiga_idle_calm',
          audio: 'assets/audio/tiga_dyc/line_02_greet.mp3',
          caption: '见到你很高兴，邓亦宸。我听你的好朋友霍曦说起过你，说你是个非常勇敢、也很喜欢奥特曼的孩子。最近在幼儿园里，你过得好吗？',
          pauseAfterMs: 4200,
        },
        {
          clip: 'tiga_talk_steady',
          midClips: [{ atMs: 6500, clip: 'tiga_idle_attentive' }],
          pauseClip: 'tiga_idle_attentive',
          audio: 'assets/audio/tiga_dyc/line_03_lead.mp3',
          caption: '听起来很不错。邓亦宸，我还听说，你心里一直有点担心，如果有一天幼儿园里发生了地震，该怎么办，对吗？',
          pauseAfterMs: 3800,
        },
        {
          clip: 'tiga_talk_reassure',
          pauseClip: 'tiga_idle_calm',
          audio: 'assets/audio/tiga_dyc/line_04_reassure.mp3',
          caption: '不用害怕，邓亦宸。大地突然摇晃的时候，说不定只是我在很远很远的地方和怪兽战斗，动静太大传到了地面上，并不是冲着你来的。',
          pauseAfterMs: 2200,
        },
        {
          clip: 'tiga_talk_instruct',
          midClips: [
            { atMs: 11500, clip: 'tiga_hero_oath' },
            { atMs: 17500, clip: 'tiga_hero_beam' },
          ],
          pauseClip: 'tiga_idle_calm',
          audio: 'assets/audio/tiga_dyc/line_05_protect.mp3',
          caption: '如果真的感觉到地面晃动，你一定要像勇敢的小战士一样冷静——马上蹲下来，躲到结实的小桌子下面，用双手紧紧护住自己的头和脖子。等晃动停下来，不要乱跑，紧紧跟着老师排好队走到外面的空地上去。只要你先保护好自己，迪迦就会立刻赶来，用光线彻底打败捣乱的怪兽，守护你和你的幼儿园。',
          pauseAfterMs: 3500,
        },
        {
          clip: 'tiga_hero_fistbump',
          pauseClip: 'tiga_hero_oath',
          audio: 'assets/audio/tiga_dyc/line_06_fistbump.mp3',
          caption: '现在，请伸出你的小拳头，对着屏幕，和迪迦碰一下拳吧！很好，我已经把光之力量传给你了。记住，只要心中有光，无论遇到什么都不用害怕。',
          pauseAfterMs: 3600,
        },
        {
          clip: 'tiga_blue_to_red',
          pauseClip: 'tiga_red_farewell',
          audio: 'assets/audio/tiga_dyc/line_07_redalert.mp3',
          caption: '邓亦宸，你听——我胸口的彩色计时器变红了。刚才的战斗消耗了太多能量，我必须立刻飞回去补充光芒了。',
          pauseAfterMs: 800,
        },
        {
          clip: 'tiga_red_farewell',
          midClips: [{ atMs: 14750, clip: 'tiga_fly_away' }],
          audio: 'assets/audio/tiga_dyc/line_08_bye_fly.mp3',
          caption: '先聊到这里吧，邓亦宸。我是通过飞燕号的摄像头在和你通话，我这里没有挂断电话的按钮，只能先走了。等我飞走后，就拜托你帮我按下屏幕下面那个红色的按钮，把电话挂掉吧。要一直做勇敢的孩子，我们下次再见——',
          promptHangupAtMs: 9500,
          pauseAfterMs: 0,
        },
      ],
    },
  ],
};
