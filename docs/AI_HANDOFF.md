# AI_HANDOFF — 現在のプロジェクト状態

**最終更新：2026-10-30**
対象：`manabi-ai-lab/manabi-ai-lab.github.io`（**public**）
公開URL：https://manabi-ai-lab.github.io/

このファイルは、複数のAI・複数のチャットをまたいで作業するための「共通セーブデータ」です。
作業を始める前にここと現在の `main` を読んでください。オーナーに過去の経緯を説明させないこと。

---

## 1. このリポジトリは何か

**MANABI LAB** — 教育 × AI の公開サイト。静的HTMLのみ、ビルド不要。
`main` に push すると GitHub Pages に反映されます。

```
index.html        トップ（二つの入口）
kids/             まなびソング（子ども・家族向け）
educators/        教育 × AI 実践ノート（大人向け）
projects/         制作実績（工程の記録）
about/            このサイトについて
404.html          存在しないURL用
style.css         全ページ共通
sitemap.xml       ページを増やしたら1行足す
robots.txt        sitemap の場所を知らせるだけ
favicon.svg       ファビコン
.nojekyll         Jekyll ビルドを止める（残置。消さない）
docs/             このファイルと DECISION_LOG.md
```

フレームワークは意図的に入れていません。移行を検討するのは、ページが20枚を超えるか、
検索・タグ絞り込みが必要になったとき（→ DECISION_LOG D-1）。

## 2. 現在地点

- サイトは**5ページ構成＋404**。実践ノートの memo は **1〜7**。
- SEO・OGP・アクセシビリティのブラッシュアップは**適用済み**
  （canonical / og / twitter:card / theme-color / skip link / aria-current / sitemap / robots / favicon / 404）。
- `main` は 2026-07-28 から 2026-10-30 まで動いていませんでした。
  その間の作業が未マージブランチに溜まっていたため、2026-10-30 に統合しています（→ 第4節）。

## 3. 未完了・次に確認すべきこと

- [ ] 歴史学習ソングは縄文〜江戸で**全38曲の計画**。現在サイトに掲載しているのは2曲
      （『和を以て 〜聖徳太子〜』『KOFUNビート★時代ジャンプ』）。
      第3作『奈良の光／聖武天皇』、第4作『ぎょうき ぼさつびーと』は**サイト未掲載**。
      → 公開済みのものは `kids/` と `projects/` にカードを1枚ずつ足す。
- [ ] BGMシリーズ『放課後トークルーム』も**サイト未掲載**（別リポジトリへ移設済み）。
- [ ] `og:image` は未設定（現在 `twitter:card` は `summary`）。画像を用意するなら合わせて更新する。

## 4. ブランチの扱い（重要）

作業ブランチが放置されやすいリポジトリです。**作業が終わったら main に入れるか、消すか決めること。**

| ブランチ | 扱い |
| --- | --- |
| `claude/repository-brushup-crdshg` | 2026-10-30 に統合済み。**削除可** |
| `claude/postal-poste-restante-factcheck-yoswee` | 2026-10-30 に統合済み。**削除可** |
| `claude/gyoki-bosatsu-beat-draft-9gndo7` | **main にマージしない**。マージすると `drafts/` が main に復活する（→ DECISION_LOG D-3） |
| `claude/kemari-clip-transfer-qdx394` | 一時受け渡し用。中身は削除済みで差分なし。**削除可** |
| `claude/kemari-short-transfer-qdx394` | 同上。**削除可** |
| `claude/manabi-bgm-youtube-release-dkojhi` | 本番リポジトリへ移設済み。差分なし。**削除可** |

## 5. 変更してはいけない / 注意する箇所

- **`.nojekyll` を消さない。** GitHub Pages の Jekyll ビルドを止めるために置いています。
- **`drafts/` を作らない。** 下書きは非公開リポジトリ（lab-private）側に置きます（→ DECISION_LOG D-3）。
- **このリポジトリは public です。** 一度コミットした内容は、後で削除しても履歴から読めます。
- **職業・勤務先が特定される表現を書かない**（→ DECISION_LOG D-4）。
- 語呂・年号・史実の記述は**人が確認する**。AIの出力をそのまま載せない（→ DECISION_LOG D-5）。

## 6. 更新のしかた

- 作品が増えたら … `kids/` と `projects/` にカードを1枚ずつ
- 制作で詰まったことがあれば … `educators/` に `.memo` を1つ（番号を連番で続ける）
- **新しいページを作る前に、既存ページに足せないか考える**
- 新しいページを作ったら … `sitemap.xml` に1行、各ページのフッターに1リンク、canonical と og:url を自ページのURLに

## 7. 公開前の確認

作業手順・設計図・現場の資料は**別の非公開リポジトリ**にあり、公開してよい内容の判断基準もそちらにあります。
コミット前に非公開リポジトリの `docs/PUBLICATION_CHECKLIST.md` を通すこと。
特に、学校名・地域・個人が特定される記述と、画像のExifメタデータに注意します。

## 8. 大きな変更が終わったら

このファイルを更新してください。長期的に残すべき判断は `docs/DECISION_LOG.md` へ。
細かなCSS修正や一時的な作業ログは Decision Log に残しません。
