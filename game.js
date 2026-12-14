(() => {
  'use strict';

  const TARGET_STORAGE_KEY = 'nanikaga_okashii_targets_v39_51stages';
  const UNLOCK_STORAGE_KEY = 'nanikaga_okashii_stage_select_unlocked_v39_51stages';
  // Read previous saves once. All writes use the new title.
  const previousTitle = 'it_feels_off';
  const LEGACY_TARGET_STORAGE_KEYS = [previousTitle + '_targets_v38_45stages'];
  const LEGACY_UNLOCK_STORAGE_KEYS = ['v38_45stages','v36_46stages','v35_46stages','v33_36stages']
    .map(version => previousTitle + '_stage_select_unlocked_' + version);
  const EDIT_STEP = 0.005;
  const MIN_SIZE = 0.01;
  const CORRECT_ICON_SRC = 'assets/correct.svg';
  const WRONG_ICON_SRC = 'assets/wrong.svg';
  const GAME_BGM_SRCS = ['assets/Locked_Ward.mp3'];

  const addedStages = [
  {
    "src": "assets/scene47.webp",
    "targets": [
      {
        "x": 0.753,
        "y": 0.748,
        "w": 0.247,
        "h": 0.135,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "湯船の奥から、二つの目がこちらを見ている……"
  },
  {
    "src": "assets/scene48.webp",
    "targets": [
      {
        "x": 0.13,
        "y": 0.452,
        "w": 0.135,
        "h": 0.068,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "走っている電車の窓に、外から手をついているのは誰？"
  },
  {
    "src": "assets/scene49.webp",
    "targets": [
      {
        "x": 0.019,
        "y": 0.092,
        "w": 0.302,
        "h": 0.331,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "霧の中の木々に紛れて、長い髪の女が笑っている……"
  },
  {
    "src": "assets/scene50.webp",
    "targets": [
      {
        "x": 0.105,
        "y": 0.423,
        "w": 0.226,
        "h": 0.31,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "波打ち際に、肌が真っ白で目が真っ黒な女が立っている……"
  },
  {
    "src": "assets/scene51.webp",
    "targets": [
      {
        "x": 0.026,
        "y": 0.15,
        "w": 0.155,
        "h": 0.074,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "カーテンの左側。壁に開いた目が、じっとこちらを見ている……"
  },
  {
    "src": "assets/scene52.webp",
    "targets": [
      {
        "x": 0.598,
        "y": 0.059,
        "w": 0.275,
        "h": 0.254,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "ポニーテールの私が振り返っても、鏡の中のツインテールの子は正面を向いたまま……"
  }
];
  const defaultStages = [
  ...addedStages,
  {
    "src": "assets/scene25.jpg",
    "targets": [
      {
        "x": 0.12,
        "y": 0.269,
        "w": 0.375,
        "h": 0.42,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "ここ、5階だよ……！？"
  },
  {
    "src": "assets/scene40.jpg",
    "targets": [
      {
        "x": 0.077,
        "y": 0.174,
        "w": 0.166,
        "h": 0.36,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "カーテンの陰に、誰かが隠れているような不自然な膨らみがある……"
  },
  {
    "src": "assets/scene4.jpg",
    "targets": [
      {
        "x": 0.272,
        "y": 0.511,
        "w": 0.512,
        "h": 0.115,
        "shape": "ellipse",
        "angle": 21
      },
      {
        "x": 0.733,
        "y": 0.217,
        "w": 0.141,
        "h": 0.371,
        "shape": "ellipse",
        "angle": 10
      }
    ],
    "explanation": "えっと、先生……\nそれで私の状態、分かるんですか……？"
  },
  {
    "src": "assets/scene38.jpg",
    "targets": [
      {
        "x": 0.495,
        "y": 0.23,
        "w": 0.105,
        "h": 0.047,
        "shape": "ellipse",
        "angle": 0
      },
      {
        "x": 0.264,
        "y": 0.401,
        "w": 0.138,
        "h": 0.118,
        "shape": "ellipse",
        "angle": -40
      }
    ],
    "explanation": "腹話術師本人まで、人形のような姿をしている……"
  },
  {
    "src": "assets/scene39.jpg",
    "targets": [
      {
        "x": 0.734,
        "y": 0.661,
        "w": 0.241,
        "h": 0.209,
        "shape": "ellipse",
        "angle": -46
      }
    ],
    "explanation": "修学旅行の夜なのに、テーブルには酒の缶が並んでいる……"
  },
  {
    "src": "assets/scene35.jpg",
    "targets": [
      {
        "x": 0.78,
        "y": 0.364,
        "w": 0.22,
        "h": 0.375,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "バトンを持っていないと失格だよ！"
  },
  {
    "src": "assets/scene34.jpg",
    "targets": [
      {
        "x": 0.192,
        "y": 0.719,
        "w": 0.208,
        "h": 0.281,
        "shape": "ellipse",
        "angle": 43
      },
      {
        "x": 0,
        "y": 0.902,
        "w": 0.244,
        "h": 0.098,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "神社にお参りするときはお守りを身に着けて来ようね"
  },
  {
    "src": "assets/scene11.jpg",
    "targets": [
      {
        "x": 0.026,
        "y": 0.162,
        "w": 0.339,
        "h": 0.242,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "窓に映る私はこの世の者ではないようだ……"
  },
  {
    "src": "assets/scene9.jpg",
    "targets": [
      {
        "x": 0.479,
        "y": 0.305,
        "w": 0.173,
        "h": 0.156,
        "shape": "rect",
        "angle": 7
      },
      {
        "x": 0.207,
        "y": 0.418,
        "w": 0.183,
        "h": 0.125,
        "shape": "rect",
        "angle": 13
      }
    ],
    "explanation": "この女性、自分を探している……"
  },
  {
    "src": "assets/scene33.jpg",
    "targets": [
      {
        "x": 0.049,
        "y": 0.333,
        "w": 0.171,
        "h": 0.328,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "この女性だけ影がないが……"
  },
  {
    "src": "assets/scene28.jpg",
    "targets": [
      {
        "x": 0.675,
        "y": 0.323,
        "w": 0.24,
        "h": 0.216,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "えッ……？\n彼女……着けてない……！？"
  },
  {
    "src": "assets/scene18.jpg",
    "targets": [
      {
        "x": 0.154,
        "y": 0.143,
        "w": 0.41,
        "h": 0.111,
        "shape": "ellipse",
        "angle": -11
      }
    ],
    "explanation": "本物の刃物を持ち込んでいる者がいるようだが……"
  },
  {
    "src": "assets/scene13.jpg",
    "targets": [
      {
        "x": 0.447,
        "y": 0.701,
        "w": 0.351,
        "h": 0.127,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "お婆ちゃんの漬物、いつもとちょっと味が違うね……"
  },
  {
    "src": "assets/scene19.jpg",
    "targets": [
      {
        "x": 0.585,
        "y": 0.678,
        "w": 0.327,
        "h": 0.122,
        "shape": "ellipse",
        "angle": 28
      }
    ],
    "explanation": "それはぬいぐるみではないようだが……"
  },
  {
    "src": "assets/scene45.jpg",
    "targets": [
      {
        "x": 0.327,
        "y": 0.389,
        "w": 0.169,
        "h": 0.062,
        "shape": "rect",
        "angle": 0
      }
    ],
    "explanation": "高速道路を逆走して、こちらへ向かって来る車がある……"
  },
  {
    "src": "assets/scene7.jpg",
    "targets": [
      {
        "x": 0.865,
        "y": 0.31,
        "w": 0.121,
        "h": 0.244,
        "shape": "rect",
        "angle": 0
      }
    ],
    "explanation": "夫は目の見えない妻に巨額の保険をかけているらしい"
  },
  {
    "src": "assets/scene2.jpg",
    "targets": [
      {
        "x": 0.565,
        "y": 0.247,
        "w": 0.171,
        "h": 0.175,
        "shape": "ellipse",
        "angle": 0
      },
      {
        "x": 0.377,
        "y": 0.248,
        "w": 0.088,
        "h": 0.079,
        "shape": "ellipse",
        "angle": 12
      }
    ],
    "explanation": "お母さんは入学できませんよ"
  },
  {
    "src": "assets/scene24.jpg",
    "targets": [
      {
        "x": 0.445,
        "y": 0.378,
        "w": 0.175,
        "h": 0.159,
        "shape": "rect",
        "angle": -18
      }
    ],
    "explanation": "袋を間違えたのかな……？"
  },
  {
    "src": "assets/scene14.jpg",
    "targets": [
      {
        "x": 0.405,
        "y": 0.621,
        "w": 0.213,
        "h": 0.165,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "井戸に映る顔が一人多い……"
  },
  {
    "src": "assets/scene27.jpg",
    "targets": [
      {
        "x": 0.488,
        "y": 0.698,
        "w": 0.251,
        "h": 0.137,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "この後大惨事になる"
  },
  {
    "src": "assets/scene41.jpg",
    "targets": [
      {
        "x": 0.416,
        "y": 0.06,
        "w": 0.196,
        "h": 0.207,
        "shape": "ellipse",
        "angle": -28
      }
    ],
    "explanation": "背後で、列車へ飛び込もうとしている人影が見える……"
  },
  {
    "src": "assets/scene46.jpg",
    "targets": [
      {
        "x": 0.535,
        "y": 0.555,
        "w": 0.19,
        "h": 0.165,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "男性はポケットに何かを隠し、少女を脅しているようだ……"
  },
  {
    "src": "assets/scene16.jpg",
    "targets": [
      {
        "x": 0.415,
        "y": 0.351,
        "w": 0.103,
        "h": 0.232,
        "shape": "rect",
        "angle": 0
      }
    ],
    "explanation": "着ぐるみの前後が逆のようだが……\n警察官は誰を探しているのだろうか……？"
  },
  {
    "src": "assets/scene31.jpg",
    "targets": [
      {
        "x": 0.418,
        "y": 0.565,
        "w": 0.373,
        "h": 0.046,
        "shape": "rect",
        "angle": 10
      }
    ],
    "explanation": "右の女性は、箸の代わりに2本の鉛筆を使っている……"
  },
  {
    "src": "assets/scene37.jpg",
    "targets": [
      {
        "x": 0,
        "y": 0.254,
        "w": 0.171,
        "h": 0.151,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "車窓に、目の下にクマのある男の顔が映り込んでいる……"
  },
  {
    "src": "assets/scene22.jpg",
    "targets": [
      {
        "x": 0.347,
        "y": 0.523,
        "w": 0.161,
        "h": 0.092,
        "shape": "rect",
        "angle": -7
      }
    ],
    "explanation": "それ、スマホじゃないよね……？"
  },
  {
    "src": "assets/scene10.jpg",
    "targets": [
      {
        "x": 0.579,
        "y": 0.006,
        "w": 0.17,
        "h": 0.1,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "そんな重そうなボールで演技できるの……？"
  },
  {
    "src": "assets/scene44.jpg",
    "targets": [
      {
        "x": 0.299,
        "y": 0.229,
        "w": 0.107,
        "h": 0.047,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "鏡に映る女性の目の周りに痣がある……"
  },
  {
    "src": "assets/scene8.jpg",
    "targets": [
      {
        "x": 0.499,
        "y": 0.235,
        "w": 0.112,
        "h": 0.11,
        "shape": "rect",
        "angle": 0
      }
    ],
    "explanation": "楽しいオンライン飲み会なのだが……\n教えるべきだろうか……？"
  },
  {
    "src": "assets/scene20.jpg",
    "targets": [
      {
        "x": 0.253,
        "y": 0.258,
        "w": 0.097,
        "h": 0.121,
        "shape": "rect",
        "angle": -7
      }
    ],
    "explanation": "短冊の中に謎のお札が混じっている……"
  },
  {
    "src": "assets/scene5.jpg",
    "targets": [
      {
        "x": 0.306,
        "y": 0.567,
        "w": 0.147,
        "h": 0.1,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "一見平和な自撮りのようだが……\nこの後ホームはパニックになる"
  },
  {
    "src": "assets/scene23.jpg",
    "targets": [
      {
        "x": 0.076,
        "y": 0.562,
        "w": 0.161,
        "h": 0.045,
        "shape": "rect",
        "angle": 0
      }
    ],
    "explanation": "「今夜は黒か……♥」\nこの少年は一体何を見ているのだろうか……？"
  },
  {
    "src": "assets/scene17.jpg",
    "targets": [
      {
        "x": 0.543,
        "y": 0.855,
        "w": 0.207,
        "h": 0.051,
        "shape": "rect",
        "angle": -29
      }
    ],
    "explanation": "そのチョコレートには何が入っているのだろうか……？"
  },
  {
    "src": "assets/scene21.jpg",
    "targets": [
      {
        "x": 0.328,
        "y": 0.387,
        "w": 0.123,
        "h": 0.107,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "「今夜も客が捕まらないな……」\nドライバーには後部座席に既に客がいることが分からないらしい……"
  },
  {
    "src": "assets/scene43.jpg",
    "targets": [
      {
        "x": 0.091,
        "y": 0.019,
        "w": 0.129,
        "h": 0.065,
        "shape": "rect",
        "angle": 0
      }
    ],
    "explanation": "試着室の中に監視カメラが設置されている……"
  },
  {
    "src": "assets/scene1.jpg",
    "targets": [
      {
        "x": 0.821,
        "y": 0.786,
        "w": 0.099,
        "h": 0.056,
        "shape": "ellipse",
        "angle": 0
      },
      {
        "x": 0.883,
        "y": 0.768,
        "w": 0.088,
        "h": 0.052,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "それは魚の目玉ではないようだが……"
  },
  {
    "src": "assets/scene12.jpg",
    "targets": [
      {
        "x": 0.772,
        "y": 0.159,
        "w": 0.089,
        "h": 0.036,
        "shape": "ellipse",
        "angle": 0
      },
      {
        "x": 0.793,
        "y": 0.33,
        "w": 0.057,
        "h": 0.093,
        "shape": "rect",
        "angle": 0
      }
    ],
    "explanation": "友人が訪ねて来たのだが……\n何かがおかしい"
  },
  {
    "src": "assets/scene32.jpg",
    "targets": [
      {
        "x": 0.82,
        "y": 0.568,
        "w": 0.135,
        "h": 0.041,
        "shape": "rect",
        "angle": 34
      }
    ],
    "explanation": "金額が合っていないが、このバカップルは気付かないようだ……"
  },
  {
    "src": "assets/scene36.jpg",
    "targets": [
      {
        "x": 0.735,
        "y": 0.673,
        "w": 0.11,
        "h": 0.041,
        "shape": "rect",
        "angle": 7
      }
    ],
    "explanation": "ドアの下の隙間にスマホのカメラが見える……"
  },
  {
    "src": "assets/scene15.jpg",
    "targets": [
      {
        "x": 0.638,
        "y": 0.284,
        "w": 0.141,
        "h": 0.026,
        "shape": "rect",
        "angle": 0
      }
    ],
    "explanation": "ツリーの中に誰かが潜んでいる……"
  },
  {
    "src": "assets/scene3.jpg",
    "targets": [
      {
        "x": 0.722,
        "y": 0.615,
        "w": 0.081,
        "h": 0.055,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "ホームの下から伸びている手が……\nこの駅は飛び込み自殺の名所らしい"
  },
  {
    "src": "assets/scene6.jpg",
    "targets": [
      {
        "x": 0.355,
        "y": 0.438,
        "w": 0.102,
        "h": 0.043,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "最近この辺りに、女性の下着ばかり盗む変態が出没しているらしい"
  },
  {
    "src": "assets/scene30.jpg",
    "targets": [
      {
        "x": 0.697,
        "y": 0.251,
        "w": 0.097,
        "h": 0.044,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "あるメイドカフェのPR画像\n右上のメイドさんは何かに呪われているようだ……"
  },
  {
    "src": "assets/scene26.jpg",
    "targets": [
      {
        "x": 0.753,
        "y": 0.177,
        "w": 0.106,
        "h": 0.028,
        "shape": "rect",
        "angle": 0
      }
    ],
    "explanation": "急性した同級生の葬儀\n顔を覆って泣いている彼女は、笑っているように見えるが……"
  },
  {
    "src": "assets/scene29.jpg",
    "targets": [
      {
        "x": 0.462,
        "y": 0.758,
        "w": 0.048,
        "h": 0.057,
        "shape": "ellipse",
        "angle": 0
      }
    ],
    "explanation": "水面に映る建物の屋上に、人影が映り込んでいる……"
  }
];

  const deepClone = (value) => JSON.parse(JSON.stringify(value));
  const stages = deepClone(defaultStages);
  const $ = (id) => document.getElementById(id);

  const startPanel = $('startPanel');
  const stageSelectPanel = $('stageSelectPanel');
  const gamePanel = $('gamePanel');
  const editorPanel = $('editorPanel');
  const resultPanel = $('resultPanel');

  const secretEditorTrigger = $('secretEditorTrigger');
  const stageSelectTitle = $('stageSelectTitle');
  const startButton = $('startButton');
  const stageSelectButton = $('stageSelectButton');
  const stageBackButton = $('stageBackButton');
  const stageGrid = $('stageGrid');

  const imageShell = $('imageShell');
  const sceneImage = $('sceneImage');
  const markerLayer = $('markerLayer');
  const loading = $('loading');
  const stageText = $('stageText');
  const soundButtons = Array.from(document.querySelectorAll('.sound-button'));

  const resultSymbol = $('resultSymbol');
  const resultTitle = $('resultTitle');
  const resultMessage = $('resultMessage');
  const clearCount = $('clearCount');
  const missCount = $('missCount');
  const retryButton = $('retryButton');
  const resultStageSelectButton = $('resultStageSelectButton');
  const quitButton = $('quitButton');

  const answerOverlay = $('answerOverlay');
  const answerImage = $('answerImage');
  const answerExplanation = $('answerExplanation');
  const answerNextButton = $('answerNextButton');
  const toast = $('toast');

  const editorPrevButton = $('editorPrevButton');
  const editorNextButton = $('editorNextButton');
  const editorStageLabel = $('editorStageLabel');
  const editorImage = $('editorImage');
  const editorOverlay = $('editorOverlay');
  const editRect1 = $('editRect1');
  const editRect2 = $('editRect2');
  const editorLoading = $('editorLoading');
  const editorValues = $('editorValues');
  const editorPlayButton = $('editorPlayButton');
  const editorBackButton = $('editorBackButton');
  const editorResetButton = $('editorResetButton');
  const editorCopyCurrentButton = $('editorCopyCurrentButton');
  const editorCopyAllButton = $('editorCopyAllButton');
  const shapeSelect = $('shapeSelect');
  const angleInput = $('angleInput');
  const angleValue = $('angleValue');
  const explanationInput = $('explanationInput');
  const editorSaveTextButton = $('editorSaveTextButton');
  const target1Button = $('target1Button');
  const target2Button = $('target2Button');
  const addSecondTargetButton = $('addSecondTargetButton');
  const removeTargetButton = $('removeTargetButton');

  let stageIndex = 0;
  let stageMisses = 0;
  let totalMisses = 0;
  let solved = false;
  let playMode = 'campaign';
  let stageSelectUnlocked = false;
  let lastMatchedTarget = null;
  let toastTimer = null;
  let audioContext = null;
  let masterGain = null;
  let soundEnabled = true;
  let bgmTracks = [];
  let currentBgmIndex = 0;
  let currentBgmMode = 'off';

  let editStageIndex = 0;
  let editTargetIndex = 0;
  let editorDrawing = false;
  let drawStart = null;

  function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }
  function round3(v) { return Math.round(v * 1000) / 1000; }

  function normalizeAngle(value) {
    const raw = Number(value) || 0;
    let angle = ((raw + 180) % 360 + 360) % 360 - 180;
    if (Math.abs(angle) < 0.0005) angle = 0;
    return round3(angle);
  }

  function normalizeTarget(target) {
    let shape = target?.shape;
    if (shape === 'circle') shape = 'ellipse';
    if (shape === 'parallelogram') shape = 'rect';
    if (!['rect','ellipse'].includes(shape)) shape = 'rect';
    const t = {
      x: clamp(Number(target?.x) || 0, 0, 1),
      y: clamp(Number(target?.y) || 0, 0, 1),
      w: clamp(Number(target?.w) || MIN_SIZE, MIN_SIZE, 1),
      h: clamp(Number(target?.h) || MIN_SIZE, MIN_SIZE, 1),
      shape,
      angle: normalizeAngle(target?.angle)
    };
    if (t.x + t.w > 1) t.x = 1 - t.w;
    if (t.y + t.h > 1) t.y = 1 - t.h;
    t.x = clamp(t.x, 0, 1 - MIN_SIZE);
    t.y = clamp(t.y, 0, 1 - MIN_SIZE);
    t.w = clamp(t.w, MIN_SIZE, 1 - t.x);
    t.h = clamp(t.h, MIN_SIZE, 1 - t.y);
    return { x: round3(t.x), y: round3(t.y), w: round3(t.w), h: round3(t.h), shape: t.shape, angle: t.angle };
  }

  function getStageTargets(stage) {
    const source = Array.isArray(stage?.targets) && stage.targets.length
      ? stage.targets
      : (stage?.target ? [stage.target] : []);
    const targets = source.filter(Boolean).slice(0, 2).map(normalizeTarget);
    if (!targets.length) targets.push(normalizeTarget({ x: 0.4, y: 0.4, w: 0.2, h: 0.16, shape: 'rect' }));
    stage.targets = targets;
    stage.target = targets[0];
    return targets;
  }

  function setStageTargets(stage, targets) {
    const normalized = (Array.isArray(targets) ? targets : [targets])
      .filter(Boolean).slice(0, 2).map(normalizeTarget);
    stage.targets = normalized.length ? normalized : [normalizeTarget({ x:0.4, y:0.4, w:0.2, h:0.16, shape:'rect' })];
    stage.target = stage.targets[0];
    return stage.targets;
  }

  defaultStages.forEach((s) => setStageTargets(s, s.targets || s.target));
  stages.forEach((s) => setStageTargets(s, s.targets || s.target));

  function getStoredValue(primary, legacy=[]) {
    const direct = localStorage.getItem(primary);
    if (direct) return direct;
    for (const key of legacy) {
      const v = localStorage.getItem(key);
      if (v) return v;
    }
    return null;
  }

  function applySavedEntry(stage, entry) {
    if (!stage || !entry) return;
    if (Array.isArray(entry)) setStageTargets(stage, entry);
    else {
      if (Array.isArray(entry.targets)) setStageTargets(stage, entry.targets);
      else if (entry.target) setStageTargets(stage, [entry.target]);
      if (typeof entry.explanation === 'string') stage.explanation = entry.explanation;
    }
  }

  function loadCustomStages() {
    try {
      const direct = localStorage.getItem(TARGET_STORAGE_KEY);
      if (direct) {
        const saved = JSON.parse(direct);
        if (Array.isArray(saved)) saved.forEach((entry,index)=>applySavedEntry(stages[index],entry));
        return;
      }
      for (const key of LEGACY_TARGET_STORAGE_KEYS) {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const saved = JSON.parse(raw);
        if (!Array.isArray(saved)) continue;
        // v38 stored entries in display order. Its 45 scenes follow the new ones.
        saved.forEach((entry,index)=>applySavedEntry(stages[index + addedStages.length],entry));
        saveCustomStages();
        return;
      }
    } catch (e) {
      console.warn('saved settings load failed', e);
    }
  }

  function saveCustomStages() {
    const payload = stages.map((s) => ({ targets: getStageTargets(s), explanation: String(s.explanation ?? '') }));
    localStorage.setItem(TARGET_STORAGE_KEY, JSON.stringify(payload));
  }

  function loadUnlockState() {
    stageSelectUnlocked = localStorage.getItem(UNLOCK_STORAGE_KEY) === '1'
      || LEGACY_UNLOCK_STORAGE_KEYS.some((k) => localStorage.getItem(k) === '1');
    if (stageSelectUnlocked) localStorage.setItem(UNLOCK_STORAGE_KEY, '1');
  }

  function setView(view) {
    startPanel.classList.toggle('hidden', view !== 'start');
    stageSelectPanel.classList.toggle('hidden', view !== 'select');
    gamePanel.classList.toggle('hidden', view !== 'game');
    editorPanel.classList.toggle('hidden', view !== 'editor');
    resultPanel.classList.toggle('hidden', view !== 'result');
    document.body.style.overflow = view === 'game' ? 'hidden' : '';
    try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (_) { try { window.scrollTo(0, 0); } catch (_) {} }
  }

  function updateUnlockUi() {
    stageSelectButton.classList.toggle('hidden', !stageSelectUnlocked);
    resultStageSelectButton.classList.toggle('hidden', !stageSelectUnlocked);
  }

  function unlockStageSelect() {
    stageSelectUnlocked = true;
    localStorage.setItem(UNLOCK_STORAGE_KEY, '1');
    updateUnlockUi();
  }

  function ensureAudioContext() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioContext) {
        audioContext = new Ctx();
        masterGain = audioContext.createGain();
        masterGain.gain.value = 0.9;
        masterGain.connect(audioContext.destination);
      }
      if (audioContext.state === 'suspended') {
        const resumed = audioContext.resume();
        if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
      }
      return audioContext;
    } catch (error) {
      console.warn('AudioContext initialization failed; game will continue without synthesized SFX.', error);
      return null;
    }
  }

  function getAudio(src, volume) {
    const a = new Audio(src);
    a.loop = false;
    a.preload = 'auto';
    a.volume = volume;
    a.setAttribute('playsinline','');
    return a;
  }

  function ensureBgm() {
    if (bgmTracks.length) return;
    try {
      bgmTracks = GAME_BGM_SRCS.map((src)=>getAudio(src,0.30));
      bgmTracks.forEach((track,index)=>{
        track.addEventListener('ended',()=>{
          if (!soundEnabled || currentBgmMode !== 'game') return;
          currentBgmIndex = (index + 1) % bgmTracks.length;
          try { track.currentTime = 0; } catch (_) {}
          playCurrentBgm();
        });
      });
    } catch (error) {
      console.warn('BGM initialization failed; continuing without BGM.', error);
      bgmTracks = [];
    }
  }

  function pauseAllBgm(reset=false) {
    ensureBgm();
    bgmTracks.forEach((track)=>{
      track.pause();
      if (reset) try { track.currentTime = 0; } catch (_) {}
    });
  }

  function playCurrentBgm() {
    ensureBgm();
    if (!soundEnabled || currentBgmMode !== 'game' || !bgmTracks.length) return;
    bgmTracks.forEach((track,index)=>{ if(index!==currentBgmIndex) track.pause(); });
    const track=bgmTracks[currentBgmIndex];
    if (track.ended) try { track.currentTime = 0; } catch (_) {}
    const p=track.play(); if(p?.catch)p.catch(()=>{});
  }

  function switchBgm(mode) {
    try {
      const wasGame=currentBgmMode==='game';
      currentBgmMode=mode==='game'?'game':'off';
      ensureBgm();
      if (!soundEnabled || currentBgmMode !== 'game') { pauseAllBgm(true); return; }
      if (!wasGame) { currentBgmIndex=0; pauseAllBgm(true); }
      playCurrentBgm();
    } catch (error) {
      console.warn('BGM switch failed; game will continue.', error);
      currentBgmMode = mode==='game' ? 'game' : 'off';
    }
  }

  function updateSoundButtons() {
    soundButtons.forEach((b) => {
      b.textContent = soundEnabled ? '🔊' : '🔇';
      b.setAttribute('aria-pressed', soundEnabled ? 'true' : 'false');
    });
  }

  function toggleSound(event) {
    event?.stopPropagation?.();
    soundEnabled = !soundEnabled;
    ensureAudioContext();
    if (soundEnabled && currentBgmMode === 'game') playCurrentBgm();
    else pauseAllBgm(false);
    updateSoundButtons();
  }

  function playTone(freq, start, duration, type='sine', volume=0.12) {
    const ctx = ensureAudioContext();
    if (!ctx || !soundEnabled) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq,start);
    gain.gain.setValueAtTime(0.0001,start);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002,volume),start+0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001,start+duration);
    osc.connect(gain); gain.connect(masterGain || ctx.destination);
    osc.start(start); osc.stop(start+duration+0.03);
  }

  function playNoise(start,duration,volume=0.08) {
    const ctx = ensureAudioContext();
    if (!ctx || !soundEnabled) return;
    const len = Math.max(1,Math.floor(ctx.sampleRate*duration));
    const buffer = ctx.createBuffer(1,len,ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i=0;i<data.length;i++) data[i]=(Math.random()*2-1)*(1-i/data.length);
    const source=ctx.createBufferSource(), filter=ctx.createBiquadFilter(), gain=ctx.createGain();
    source.buffer=buffer; filter.type='bandpass'; filter.frequency.value=1300; filter.Q.value=0.8;
    gain.gain.setValueAtTime(volume,start); gain.gain.exponentialRampToValueAtTime(0.0001,start+duration);
    source.connect(filter); filter.connect(gain); gain.connect(masterGain || ctx.destination);
    source.start(start); source.stop(start+duration);
  }

  function playCorrectSound() {
    const ctx=ensureAudioContext(); if(!ctx||!soundEnabled)return; const n=ctx.currentTime+0.01;
    playNoise(n,0.09,0.06); playTone(523.25,n,0.16,'square',0.08); playTone(659.25,n+0.06,0.22,'square',0.08); playTone(783.99,n+0.12,0.28,'triangle',0.10); playTone(1046.5,n+0.20,0.38,'sine',0.14);
  }
  function playWrongSound() {
    const ctx=ensureAudioContext(); if(!ctx||!soundEnabled)return; const n=ctx.currentTime+0.01;
    playNoise(n,0.16,0.07); playTone(145,n,0.38,'sawtooth',0.13); playTone(93,n+0.08,0.42,'square',0.08); playTone(62,n+0.22,0.34,'triangle',0.08);
  }
  function playClearSound() {
    const ctx=ensureAudioContext(); if(!ctx||!soundEnabled)return; const n=ctx.currentTime+0.01;
    [523,659,784,1047,1319].forEach((f,i)=>playTone(f,n+i*0.10,0.38,'triangle',0.09));
  }
  function playGameOverSound() {
    const ctx=ensureAudioContext(); if(!ctx||!soundEnabled)return; const n=ctx.currentTime+0.01;
    [220,175,147,110].forEach((f,i)=>playTone(f,n+i*0.16,0.31,i%2?'sawtooth':'square',0.08));
  }

  function updateHud() {
    stageText.textContent = `${String(stageIndex+1).padStart(2,'0')} / ${String(stages.length).padStart(2,'0')}`;
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.remove('hidden');
    toastTimer = setTimeout(()=>toast.classList.add('hidden'),1200);
  }

  function addMarker(px,py,correct) {
    const img=document.createElement('img');
    img.className=`tap-marker ${correct?'correct':'wrong'}`;
    img.src=correct?CORRECT_ICON_SRC:WRONG_ICON_SRC;
    img.alt=''; img.draggable=false; img.style.left=`${px*100}%`; img.style.top=`${py*100}%`;
    markerLayer.appendChild(img);
  }

  function hitTarget(px,py,target) {
    const t=normalizeTarget(target);
    const cx=t.x+t.w/2, cy=t.y+t.h/2;
    const dx=px-cx, dy=py-cy;
    const rad=t.angle*Math.PI/180;
    const cos=Math.cos(rad), sin=Math.sin(rad);
    const lx=dx*cos+dy*sin;
    const ly=-dx*sin+dy*cos;
    if(t.shape==='ellipse'){
      const rx=t.w/2, ry=t.h/2;
      const nx=lx/(rx||1e-9), ny=ly/(ry||1e-9);
      return nx*nx+ny*ny<=1;
    }
    return Math.abs(lx)<=t.w/2 && Math.abs(ly)<=t.h/2;
  }

  function loadStage() {
    solved=false; stageMisses=0; lastMatchedTarget=null; markerLayer.innerHTML='';
    updateHud(); loading.textContent='LOADING...'; loading.classList.remove('hidden');
    sceneImage.onload=()=>loading.classList.add('hidden');
    sceneImage.onerror=()=>{loading.textContent='画像を読み込めませんでした';};
    sceneImage.src=stages[stageIndex].src;
  }

  function startCampaign() {
    playMode='campaign'; stageIndex=0; stageMisses=0; totalMisses=0; solved=false;
    hideAnswer();
    setView('game');
    loadStage();
    // Audio must never block the game from starting.
    try { ensureAudioContext(); switchBgm('game'); } catch (error) { console.warn('Audio start failed; gameplay continues.', error); }
  }

  function startSingleStage(index) {
    playMode='single'; stageIndex=index; stageMisses=0; totalMisses=0; solved=false;
    hideAnswer();
    setView('game');
    loadStage();
    try { ensureAudioContext(); switchBgm('game'); } catch (error) { console.warn('Audio start failed; gameplay continues.', error); }
  }

  function buildStageSelect() {
    stageGrid.innerHTML='';
    stages.forEach((s,i)=>{
      const b=document.createElement('button'); b.type='button'; b.className='stage-card';
      b.innerHTML=`<img class="stage-thumb" src="${s.src}" alt="STAGE ${i+1}"><strong>STAGE ${String(i+1).padStart(2,'0')}</strong>`;
      b.addEventListener('click',()=>startSingleStage(i)); stageGrid.appendChild(b);
    });
  }

  function openStageSelect() {
    if(!stageSelectUnlocked)return;
    setView('select'); switchBgm('off');
  }

  function showAnswer(target) {
    const stage=stages[stageIndex];
    answerExplanation.textContent=stage.explanation || 'ここが違和感です。';
    answerOverlay.classList.remove('hidden');
    answerNextButton.textContent=(playMode==='campaign'&&stageIndex<stages.length-1)?'NEXT':'RESULT';
    answerImage.onload=()=>positionAnswerCrop(target);
    if(answerImage.getAttribute('src')===stage.src) positionAnswerCrop(target);
    else answerImage.src=stage.src;
  }

  function positionAnswerCrop(target) {
    const imgW=answerImage.naturalWidth||941,imgH=answerImage.naturalHeight||1672,t=normalizeTarget(target);
    const targetPxW=t.w*imgW,targetPxH=t.h*imgH;
    let cropPx=Math.max(targetPxW,targetPxH)*2.35;
    cropPx=clamp(cropPx,Math.min(imgW,imgH)*0.22,Math.min(imgW,imgH)*0.78);
    const cx=(t.x+t.w/2)*imgW,cy=(t.y+t.h/2)*imgH;
    const left=clamp(cx-cropPx/2,0,imgW-cropPx),top=clamp(cy-cropPx/2,0,imgH-cropPx);
    answerImage.style.width=`${imgW/cropPx*100}%`;
    answerImage.style.height=`${imgH/cropPx*100}%`;
    answerImage.style.left=`${-left/cropPx*100}%`;
    answerImage.style.top=`${-top/cropPx*100}%`;
  }

  function hideAnswer() { answerOverlay.classList.add('hidden'); }

  function advanceAfterAnswer() {
    hideAnswer();
    if(playMode==='single'){finishGame(true);return;}
    stageIndex+=1;
    if(stageIndex>=stages.length){unlockStageSelect();finishGame(true);return;}
    loadStage();
  }

  function handleTap(event) {
    if(solved||!loading.classList.contains('hidden'))return;
    ensureAudioContext(); if(soundEnabled&&currentBgmMode!=='game')switchBgm('game');
    const rect=sceneImage.getBoundingClientRect(); if(!rect.width||!rect.height)return;
    const px=(event.clientX-rect.left)/rect.width,py=(event.clientY-rect.top)/rect.height;
    if(px<0||px>1||py<0||py>1)return;
    const targets=getStageTargets(stages[stageIndex]);
    const hitIndex=targets.findIndex((t)=>hitTarget(px,py,t));
    const correct=hitIndex>=0;
    addMarker(px,py,correct);
    if(correct){
      solved=true; lastMatchedTarget=targets[hitIndex]; playCorrectSound();
      setTimeout(()=>showAnswer(lastMatchedTarget),420); return;
    }
    stageMisses+=1; totalMisses+=1; playWrongSound();
    if(stageMisses>=3){solved=true;setTimeout(()=>finishGame(false),560);}
  }

  function finishGame(clear) {
    hideAnswer(); switchBgm('off'); setView('result');
    if(clear)playClearSound();else playGameOverSound();
    const cleared=playMode==='single'?(clear?1:0):(clear?stages.length:stageIndex);
    const total=playMode==='single'?1:stages.length;
    clearCount.textContent=`${cleared} / ${total}`; missCount.textContent=String(totalMisses);
    if(clear){
      resultSymbol.innerHTML=`<img src="${CORRECT_ICON_SRC}" alt="正解">`;
      resultTitle.textContent=playMode==='single'?'STAGE CLEAR!':'GAME CLEAR!';
      resultMessage.textContent=playMode==='single'?`STAGE ${String(stageIndex+1).padStart(2,'0')} CLEAR`:(totalMisses===0?'NO MISS CLEAR':'すべての違和感を見つけました。');
    }else{
      resultSymbol.innerHTML=`<img src="${WRONG_ICON_SRC}" alt="不正解">`;
      resultTitle.textContent='GAME OVER';
      resultMessage.textContent=`STAGE ${String(stageIndex+1).padStart(2,'0')} で3回間違えました。`;
    }
    updateUnlockUi();
  }

  function openTitle() {
    hideAnswer(); setView('start'); switchBgm('off'); updateUnlockUi();
  }

  function formatTarget(t,index=0) {
    const n=normalizeTarget(t);
    const shapeName=n.shape==='ellipse'?'楕円':'四角';
    return `判定${index+1} / x:${n.x.toFixed(3)}  y:${n.y.toFixed(3)}  w:${n.w.toFixed(3)}  h:${n.h.toFixed(3)}  shape:${shapeName}  angle:${n.angle.toFixed(1)}°`;
  }

  function activeEditorTargets() {
    return getStageTargets(stages[editStageIndex]);
  }

  function activeEditorTarget() {
    const targets=activeEditorTargets();
    editTargetIndex=clamp(editTargetIndex,0,targets.length-1);
    return targets[editTargetIndex];
  }

  function setActiveEditorTarget(target) {
    const stage=stages[editStageIndex];
    const targets=getStageTargets(stage).slice();
    targets[editTargetIndex]=normalizeTarget(target);
    setStageTargets(stage,targets);
  }

  function applyEditRectShape(el,t,active=false) {
    if(!el)return;
    if(!t){el.classList.add('hidden');return;}
    const n=normalizeTarget(t);
    el.classList.remove('hidden','ellipse','active');
    if(n.shape==='ellipse')el.classList.add('ellipse');
    if(active)el.classList.add('active');
    el.style.left=`${n.x*100}%`;
    el.style.top=`${n.y*100}%`;
    el.style.width=`${n.w*100}%`;
    el.style.height=`${n.h*100}%`;
    el.style.transform=`rotate(${n.angle}deg)`;
    el.style.transformOrigin='50% 50%';
  }

  function updateEditorRect() {
    const targets=activeEditorTargets();
    if(editTargetIndex>=targets.length)editTargetIndex=targets.length-1;
    if(editTargetIndex<0)editTargetIndex=0;
    applyEditRectShape(editRect1,targets[0],editTargetIndex===0);
    applyEditRectShape(editRect2,targets[1],editTargetIndex===1);

    target1Button.classList.toggle('active',editTargetIndex===0);
    target2Button.classList.toggle('active',editTargetIndex===1);
    target2Button.disabled=targets.length<2;
    addSecondTargetButton.disabled=targets.length>=2;
    removeTargetButton.disabled=targets.length<=1;

    const t=targets[editTargetIndex];
    editorValues.textContent=formatTarget(t,editTargetIndex);
    editorStageLabel.textContent=`STAGE ${editStageIndex+1} / ${stages.length}`;
    shapeSelect.value=t.shape;
    angleInput.value=String(t.angle||0);
    angleValue.textContent=`${Number(t.angle||0).toFixed(0)}°`;
    explanationInput.value=stages[editStageIndex].explanation || '';
  }

  function loadEditorStage() {
    editTargetIndex=0;
    editorLoading.textContent='LOADING...'; editorLoading.classList.remove('hidden');
    editorImage.onload=()=>{editorLoading.classList.add('hidden');updateEditorRect();};
    editorImage.onerror=()=>{editorLoading.textContent='画像を読み込めませんでした';};
    editorImage.src=stages[editStageIndex].src; updateEditorRect();
  }

  function openEditor(index=0) {
    switchBgm('off');
    editStageIndex=clamp(index,0,stages.length-1);
    editTargetIndex=0;
    setView('editor'); loadEditorStage();
  }

  function pointToNormalized(event,element) {
    const r=element.getBoundingClientRect(); if(!r.width||!r.height)return null;
    const x=(event.clientX-r.left)/r.width,y=(event.clientY-r.top)/r.height;
    if(x<0||x>1||y<0||y>1)return null; return {x,y};
  }

  function beginDraw(event) {
    if(!editorLoading.classList.contains('hidden'))return;
    const p=pointToNormalized(event,editorOverlay); if(!p)return;
    editorDrawing=true; drawStart=p;
    const old=activeEditorTarget();
    setActiveEditorTarget({x:p.x,y:p.y,w:MIN_SIZE,h:MIN_SIZE,shape:old.shape,angle:old.angle});
    updateEditorRect();
    if(editorOverlay.setPointerCapture&&event.pointerId!=null)editorOverlay.setPointerCapture(event.pointerId);
  }

  function moveDraw(event) {
    if(!editorDrawing||!drawStart)return;
    const p=pointToNormalized(event,editorOverlay); if(!p)return;
    const x1=Math.min(drawStart.x,p.x),y1=Math.min(drawStart.y,p.y),x2=Math.max(drawStart.x,p.x),y2=Math.max(drawStart.y,p.y);
    const old=activeEditorTarget();
    setActiveEditorTarget({x:x1,y:y1,w:Math.max(MIN_SIZE,x2-x1),h:Math.max(MIN_SIZE,y2-y1),shape:old.shape,angle:old.angle});
    updateEditorRect();
  }

  function endDraw() {
    if(!editorDrawing)return;
    editorDrawing=false;drawStart=null;saveCustomStages();showToast(`判定${editTargetIndex+1}を保存しました`);
  }

  function selectTarget(index) {
    const targets=activeEditorTargets();
    if(!targets[index])return;
    editTargetIndex=index;updateEditorRect();
  }

  function addSecondTarget() {
    const stage=stages[editStageIndex];
    const targets=getStageTargets(stage).slice();
    if(targets.length>=2)return;
    const base=targets[0];
    targets.push(normalizeTarget({
      x:clamp(base.x+0.04,0,Math.max(0,1-base.w)),
      y:clamp(base.y+0.04,0,Math.max(0,1-base.h)),
      w:base.w,h:base.h,shape:base.shape,angle:base.angle
    }));
    setStageTargets(stage,targets);
    editTargetIndex=1;saveCustomStages();updateEditorRect();showToast('判定2を追加しました');
  }

  function removeSelectedTarget() {
    const stage=stages[editStageIndex];
    const targets=getStageTargets(stage).slice();
    if(targets.length<=1){showToast('判定は1つ以上必要です');return;}
    targets.splice(editTargetIndex,1);
    setStageTargets(stage,targets);
    editTargetIndex=0;saveCustomStages();updateEditorRect();showToast('選択中の判定を削除しました');
  }

  function tweakTarget(action) {
    const t={...activeEditorTarget()};
    switch(action){
      case 'up':t.y-=EDIT_STEP;break;
      case 'down':t.y+=EDIT_STEP;break;
      case 'left':t.x-=EDIT_STEP;break;
      case 'right':t.x+=EDIT_STEP;break;
      case 'wider':t.x-=EDIT_STEP/2;t.w+=EDIT_STEP;break;
      case 'narrower':t.x+=EDIT_STEP/2;t.w-=EDIT_STEP;break;
      case 'taller':t.y-=EDIT_STEP/2;t.h+=EDIT_STEP;break;
      case 'shorter':t.y+=EDIT_STEP/2;t.h-=EDIT_STEP;break;
      default:return;
    }
    setActiveEditorTarget(t);updateEditorRect();saveCustomStages();
  }

  function currentStageExport(index) {
    const s=stages[index];
    return {src:s.src,targets:getStageTargets(s),explanation:String(s.explanation??'')};
  }

  function copyText(text,message) {
    const fallback=()=>{const ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();showToast(message);};
    if(navigator.clipboard?.writeText)navigator.clipboard.writeText(text).then(()=>showToast(message)).catch(fallback);else fallback();
  }

  function resetCurrentStage() {
    stages[editStageIndex]=deepClone(defaultStages[editStageIndex]);
    setStageTargets(stages[editStageIndex],stages[editStageIndex].targets||stages[editStageIndex].target);
    editTargetIndex=0;saveCustomStages();loadEditorStage();showToast('初期値に戻しました');
  }

  function bindHiddenEditorHold(element,indexResolver) {
    if(!element)return;
    let timer=null,opened=false;
    const cancel=(e)=>{if(e)e.stopPropagation();clearTimeout(timer);timer=null;};
    element.addEventListener('pointerdown',(e)=>{
      e.stopPropagation();opened=false;clearTimeout(timer);
      timer=setTimeout(()=>{opened=true;openEditor(clamp(indexResolver(),0,stages.length-1));showToast('編集モード');},1600);
    });
    element.addEventListener('pointerup',(e)=>{cancel(e);if(opened){e.preventDefault();opened=false;}});
    element.addEventListener('pointercancel',cancel);
    element.addEventListener('pointerleave',cancel);
  }

  startButton.addEventListener('click',(event)=>{ event.preventDefault(); startCampaign(); });
  stageSelectButton.addEventListener('click',openStageSelect);
  stageBackButton.addEventListener('click',openTitle);
  resultStageSelectButton.addEventListener('click',openStageSelect);
  retryButton.addEventListener('click',startCampaign);
  quitButton.addEventListener('click',openTitle);
  soundButtons.forEach((b)=>b.addEventListener('click',toggleSound));
  imageShell.addEventListener('pointerup',handleTap);
  answerNextButton.addEventListener('click',advanceAfterAnswer);

  bindHiddenEditorHold(secretEditorTrigger,()=>0);
  bindHiddenEditorHold(resultSymbol,()=>stageIndex);
  bindHiddenEditorHold(resultTitle,()=>stageIndex);
  bindHiddenEditorHold(stageSelectTitle,()=>0);

  editorPrevButton.addEventListener('click',()=>{editStageIndex=(editStageIndex-1+stages.length)%stages.length;loadEditorStage();});
  editorNextButton.addEventListener('click',()=>{editStageIndex=(editStageIndex+1)%stages.length;loadEditorStage();});
  editorBackButton.addEventListener('click',openTitle);
  editorPlayButton.addEventListener('click',()=>startSingleStage(editStageIndex));
  editorResetButton.addEventListener('click',resetCurrentStage);
  editorSaveTextButton.addEventListener('click',()=>{stages[editStageIndex].explanation=explanationInput.value;saveCustomStages();showToast('説明文を保存しました');});
  editorCopyCurrentButton.addEventListener('click',()=>copyText(JSON.stringify(currentStageExport(editStageIndex),null,2),'現在の設定をコピーしました'));
  editorCopyAllButton.addEventListener('click',()=>copyText(JSON.stringify(stages.map((_,i)=>currentStageExport(i)),null,2),'全設定をコピーしました'));

  target1Button.addEventListener('click',()=>selectTarget(0));
  target2Button.addEventListener('click',()=>selectTarget(1));
  addSecondTargetButton.addEventListener('click',addSecondTarget);
  removeTargetButton.addEventListener('click',removeSelectedTarget);

  shapeSelect.addEventListener('change',()=>{
    const t={...activeEditorTarget(),shape:shapeSelect.value};
    setActiveEditorTarget(t);updateEditorRect();saveCustomStages();
  });
  angleInput.addEventListener('input',()=>{
    const t={...activeEditorTarget(),angle:Number(angleInput.value)};
    setActiveEditorTarget(t);updateEditorRect();saveCustomStages();
  });

  editorOverlay.addEventListener('pointerdown',beginDraw);
  editorOverlay.addEventListener('pointermove',moveDraw);
  editorOverlay.addEventListener('pointerup',endDraw);
  editorOverlay.addEventListener('pointercancel',endDraw);

  document.querySelector('.editor-controls-grid').addEventListener('click',(e)=>{
    const b=e.target.closest('[data-edit]');if(b)tweakTarget(b.dataset.edit);
  });

  window.addEventListener('keydown',(event)=>{
    const hiddenEdit=(event.ctrlKey||event.metaKey)&&event.shiftKey&&event.key.toLowerCase()==='e';
    if(hiddenEdit){
      event.preventDefault();
      const currentIndex=!gamePanel.classList.contains('hidden')||!resultPanel.classList.contains('hidden')?stageIndex:0;
      openEditor(currentIndex);return;
    }
    if(event.key==='Escape'&&!answerOverlay.classList.contains('hidden')){event.preventDefault();return;}
    if(!editorPanel.classList.contains('hidden')){
      if(event.key==='ArrowUp'){event.preventDefault();tweakTarget('up');}
      if(event.key==='ArrowDown'){event.preventDefault();tweakTarget('down');}
      if(event.key==='ArrowLeft'){event.preventDefault();tweakTarget('left');}
      if(event.key==='ArrowRight'){event.preventDefault();tweakTarget('right');}
    }
  });

  loadCustomStages();
  loadUnlockState();
  buildStageSelect();
  updateUnlockUi();
  updateSoundButtons();
  setView('start');
})();
