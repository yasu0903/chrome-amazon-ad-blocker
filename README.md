# chrome-amazon-ad-blocker

Amazon.co.jp のスポンサー広告・プロモーション枠を非表示にする Chrome 拡張機能です。

## インストール方法

1. このリポジトリを clone（または ZIP をダウンロードして展開）する
   ```sh
   git clone <このリポジトリのURL>
   ```
2. Chrome で `chrome://extensions` を開く
3. 右上の「デベロッパー モード」を ON にする
4. 「パッケージ化されていない拡張機能を読み込む」をクリックし、`myadblock` フォルダを選択する
5. https://www.amazon.co.jp/ を開く（すでに開いている場合は再読み込み）と広告が非表示になる

## 更新・無効化

- コードを変更した場合は、`chrome://extensions` の拡張機能カードにある更新ボタン（↻）を押してから Amazon のページを再読み込みする
- 一時的に止めたい場合はトグルを OFF、不要になったら「削除」する

## 補足

- 対象は `https://www.amazon.co.jp/*` のみ
- Chrome 105 以降が必要（CSS の `:has()` を使用）
- 非表示にする要素は `myadblock/content.css` のセレクタで指定している。`display: none !important;` の行をコメントアウトし `background-color` の行を有効にすると、非表示の代わりにピンク色で表示して確認できる
