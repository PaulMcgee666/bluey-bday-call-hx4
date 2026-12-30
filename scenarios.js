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

    // 迪迦奥特曼 V2 · OPPO 超长屏宽留白 + 单次连贯动作 + 走近大近景碰拳（13 件套）
    tiga_back_hover:    { src: 'assets/video/clip_tiga_v2_back_hover.mp4',    loop: true },
    tiga_open_turn:     { src: 'assets/video/clip_tiga_v2_open_turn.mp4',     loop: false, nextClip: 'tiga_blue_stand' },
    tiga_blue_stand:    { src: 'assets/video/clip_tiga_v2_blue_stand.mp4',    loop: true },
    tiga_talk_nod:      { src: 'assets/video/clip_tiga_v2_talk_nod.mp4',      loop: false, nextClip: 'tiga_blue_stand' },
    tiga_demo_protect:  { src: 'assets/video/clip_tiga_v2_demo_protect.mp4',  loop: false, nextClip: 'tiga_blue_stand' },
    tiga_hero_beam:     { src: 'assets/video/clip_tiga_v2_hero_beam.mp4',     loop: false, nextClip: 'tiga_blue_stand' },
    tiga_walk_in_fist:  { src: 'assets/video/clip_tiga_v2_walk_in_fist.mp4',  loop: false, nextClip: 'tiga_fist_hold' },
    tiga_fist_hold:     { src: 'assets/video/clip_tiga_v2_fist_hold.mp4',     loop: true },
    tiga_fist_back:     { src: 'assets/video/clip_tiga_v2_fist_back.mp4',     loop: false, nextClip: 'tiga_blue_stand' },
    tiga_blue_to_red:   { src: 'assets/video/clip_tiga_v2_blue_to_red.mp4',   loop: false, nextClip: 'tiga_red_stand' },
    tiga_red_stand:     { src: 'assets/video/clip_tiga_v2_red_stand.mp4',     loop: true },
    tiga_red_wave_once: { src: 'assets/video/clip_tiga_v2_red_wave_once.mp4', loop: false, nextClip: 'tiga_red_stand' },
    tiga_fly_away:      { src: 'assets/video/clip_tiga_v2_fly_away.mp4',      loop: false, endBg: 'assets/img/tiga_field_empty_9x16.png' },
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
      subtitle: '6轮紧凑高能 · 飞燕号连线 + 地震护头 + 凑屏碰拳',
      callerName: '迪迦奥特曼',
      kidName: '邓亦宸',
      avatar: 'assets/img/tiga_avatar.png',
      baseBg: 'assets/img/tiga_field_blue_9x16.png',
      startBg: 'assets/img/tiga_field_back_9x16.png',
      startClip: 'tiga_back_hover',
      idleClip: 'tiga_blue_stand',
      ringAudio: 'assets/audio/tiga_dyc/sfx_ring_tiga_op.mp3',
      ringTitle: '奇迹再现',
      previewAudio: 'assets/audio/tiga_dyc/line_01_open.mp3',
      exitClip: 'tiga_fly_away',
      steps: [
        {
          clip: 'tiga_back_hover',
          pauseClip: 'tiga_back_hover',
          audio: 'assets/audio/tiga_dyc/line_00_pilot.mp3',
          caption: '（飞燕号队员）：邓亦宸！这里是胜利队飞燕号！迪迦刚打跑怪兽，正要跟你视频连线！听得到请回答！',
          pauseAfterMs: 2500,
        },
        {
          clip: 'tiga_open_turn',
          pauseClip: 'tiga_blue_stand',
          audio: 'assets/audio/tiga_dyc/line_01_open.mp3',
          caption: '邓亦宸，我是迪迦奥特曼！霍曦告诉我，你是个超级勇敢的小战士！',
          pauseAfterMs: 2800,
        },
        {
          clip: 'tiga_blue_stand',
          midClips: [{ atMs: 2300, clip: 'tiga_talk_nod' }],
          pauseClip: 'tiga_blue_stand',
          audio: 'assets/audio/tiga_dyc/line_02_reassure.mp3',
          caption: '听说你有点担心幼儿园发生地震，对不对？别怕！有时候大地晃动，其实是我在很远的地方打怪兽呢！',
          pauseAfterMs: 2500,
        },
        {
          clip: 'tiga_demo_protect',
          midClips: [{ atMs: 7400, clip: 'tiga_hero_beam' }],
          pauseClip: 'tiga_blue_stand',
          audio: 'assets/audio/tiga_dyc/line_03_protect.mp3',
          caption: '要是真的晃起来，马上蹲到结实的桌子底下，双手抱头护好脖子，晃停了跟着老师排队去空地！剩下的交给我，迪迦一发光线打跑怪兽，保护你！',
          pauseAfterMs: 2500,
        },
        {
          clip: 'tiga_walk_in_fist',
          pauseClip: 'tiga_fist_hold',
          audio: 'assets/audio/tiga_dyc/line_04a_fist.mp3',
          caption: '来，邓亦宸！伸出你的小拳头，凑过来，跟迪迦碰一下拳！',
          pauseAfterMs: 2600,
        },
        {
          clip: 'tiga_fist_back',
          pauseClip: 'tiga_blue_stand',
          audio: 'assets/audio/tiga_dyc/line_04b_power.mp3',
          caption: '太棒了！光之力量已经传给你了，以后遇到什么都不用怕！',
          pauseAfterMs: 2200,
        },
        {
          clip: 'tiga_blue_to_red',
          midClips: [
            { atMs: 3800, clip: 'tiga_red_wave_once' },
            { atMs: 7500, clip: 'tiga_fly_away' },
          ],
          audio: 'assets/audio/tiga_dyc/line_05_red_bye.mp3',
          caption: '听——我的计时器变红了，必须立刻回去补充光芒啦！我这边挂不了电话，先飞走咯，拜托你点下面那个红色按钮挂断！下次见！',
          promptHangupAtMs: 6000,
          pauseAfterMs: 0,
        },
      ],
    },
  ],
};
