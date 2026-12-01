It feels off - 35 STAGES / v30

■ 起動
ZIPを展開して index.html をブラウザで開いてください。

■ 基本ルール
・画像内の違和感をタップ／クリックして見つけます。
・1ステージで3回間違えるとGAME OVERです。
・正解後は違和感箇所を1:1で拡大し、説明文を表示します。
・全35ステージをクリアするとSTAGE SELECTが解放されます。

■ 当たり判定
・1枚の画像につき最大2か所まで当たり判定を設定できます。
・判定1／判定2のどちらを押しても正解になります。
・以前の17ステージ版で保存した判定設定は、可能な範囲で判定1へ引き継ぎます。

■ 隠し編集モード
PC:
  Ctrl + Shift + E

スマホ／タブレット:
  ・タイトル画面のロゴを約1.6秒長押し
  ・クリア／ゲームオーバー画面の○×アイコン、または結果タイトルを約1.6秒長押し
  ・STAGE SELECTの見出しを約1.6秒長押し

クリア後でも隠し編集モードに入れます。

■ 編集画面
・「判定1」「判定2」で編集対象を切り替えます。
・「判定2を追加」で2つ目の判定を作成できます。
・画像上をドラッグすると選択中の判定範囲を描き直します。
・上段のボタン：判定サイズの微調整（横－／横＋／縦－／縦＋）
・下段のボタン：判定位置の移動（←／↑／↓／→）
・判定形状は四角／楕円／平行四辺形を選べます。
・説明文もステージごとに編集・保存できます。
・設定はブラウザのlocalStorageに保存されます。

■ 素材
assets/scene1.jpg ～ assets/scene35.jpg
BGM: assets/Locked_Ward.mp3


v33 changes:
- New title artwork
- No title/menu BGM; two supplied tracks alternate during gameplay
- Hitboxes are rectangle or ellipse only
- Hitboxes support rotation (-180 to 180 degrees)
- Stages sorted by total hitbox area, largest first


v34 changes:
- Updated all 36 stage target definitions to the latest user-provided coordinates, shapes, and angles.
- Reset target storage key so the new canonical target layout is loaded by default.


v35 changes:
- Total stages: 46.
- Added 10 supplied images as new stages.
- Gameplay BGM uses a single looping track. (Updated again in v38.)
- Title/menu remains silent.
- All 46 stages are sorted by total hitbox area, largest first.


v36 START fix:
- Gameplay screen and stage image load before any audio initialization.
- Audio/BGM failures no longer block START.
- Safer scroll handling for browser compatibility.


v37 fix:
- Restored the missing deepClone helper that caused a ReferenceError before START click handlers were registered.
- START flow verified in a runtime DOM test: switches to game view and loads STAGE 01 / 46.


v38 changes:
- BGM replaced with Locked_Ward.mp3 only; previous BGM removed.
- Target definitions replaced with the latest user-provided data.
- Removed stage 27 (scene42) because it duplicated stage 40 content.
- Total stages: 45.
