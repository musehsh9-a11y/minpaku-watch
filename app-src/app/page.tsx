import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

const movements = [
  {
    date: "2026年12月16日",
    city: "豊島区",
    stage: "施行",
    body: "区内全域で営業は春・夏・冬休みの年120日まで（既存施設にも適用）。住居系など区内約7割の区域では新規開設ができません。",
    source: "https://www.city.toshima.lg.jp/documents/53829/gaiyou1.pdf",
  },
  {
    date: "2026年11月24日〜12月23日",
    city: "京都市",
    stage: "意見募集中",
    body: "常駐義務（既存も経過措置後に原則適用）や住居専用地域等での新規ゼロ日規制など、規制強化案の市民意見募集。2027年2月市会提出予定です。",
    source:
      "https://www.city.kyoto.lg.jp/templates/pubcomment/hokenfukushi/0000360169.html",
  },
  {
    date: "2026年12月1日〜2027年1月4日",
    city: "江戸川区",
    stage: "意見募集中",
    body: "旅館業法施行条例及び施行細則の改正案について意見募集しています。",
    source:
      "https://www.city.edogawa.tokyo.jp/kuseijoho/kohokocho/publiccomment/koubo/20261201ryokan.html",
  },
  {
    date: "",
    city: "大田区",
    stage: "意見募集結果公表",
    body: "住宅宿泊事業・旅館業の改正骨子案への意見要旨と区の考え方を公表。特区民泊の扱いは検討中とされています。",
    source:
      "https://www.city.ota.tokyo.jp/seikatsu/hoken/minpaku/minpakujoreikaisei_kekka.files/202610ikenjyuhaku.pdf",
  },
  {
    date: "2026年10月30日",
    city: "大阪市",
    stage: "施行",
    body: "旅館業条例の改正が施行。従業者常駐（既存含む）と構造基準を新設し、近隣周知の対象を拡大しました。",
    source: "https://www.city.osaka.lg.jp/kenko/page/0000435704.html",
  },
  {
    date: "2026年10月15日〜11月13日",
    city: "新宿区",
    stage: "意見募集",
    body: "住居専用・住居・準工業・文教地区では新規禁止（特例住宅認定で年120日可）、商業系は年120日とする規制強化案。実施制限は施行2年後に既存にも適用する案です。",
    source:
      "https://www.city.shinjuku.lg.jp/kenkou/kenko01_002177_01_00001.html",
  },
  {
    date: "2026年10月20日",
    city: "世田谷区",
    stage: "素案見直し",
    body: "改正素案を見直し、住居専用地域では新たな開設（家主居住型等を除く）を原則認めない方向が示されました。",
    source: "https://www.city.setagaya.lg.jp/02245/36499.html",
  },
  {
    date: "2027年1月7日",
    city: "文京区",
    stage: "施行予定",
    body: "平日制限を区内全域へ拡大し、新規届出に近隣説明会を義務化（例外あり）。国内住所のない個人営業者には国内代理人を義務化し、代理人と変更時周知は既存施設にも適用されます。",
    source: "https://www.city.bunkyo.lg.jp/b026/p003112/index.html",
  },
  {
    date: "2027年1月1日",
    city: "台東区",
    stage: "施行予定",
    body: "第一種・第二種中高層住居専用地域、第一種・第二種文教地区で新規の営業日数をゼロとする規制が施行されます（平日営業制限は2026年10月1日施行済み、新規届出のみ対象で既存は対象外）。",
    source:
      "https://www.city.taito.lg.jp/kenchiku/jutaku/eisei/jutakulaw/minpanku20180613_003.html",
  },
  {
    date: "2026年5月29日",
    city: "大阪市",
    stage: "受付終了",
    body: "特区民泊の新規申請と、居室追加等の変更申請の受付が終了しました。",
    source: "https://www.city.osaka.lg.jp/kenko/page/0000341012.html",
  },
]

const plans = [
  {
    name: "無料",
    price: "0円",
    target: "開業を検討中の方に",
    features: ["地域別の規制一覧", "月1回のまとめ配信"],
  },
  {
    name: "ホスト",
    price: "月額980円",
    target: "個人ホスト向け",
    features: ["3自治体まで登録", "改正の即時通知", "意見公募（パブコメ）締切の通知"],
  },
  {
    name: "プロ",
    price: "月額4,980円",
    target: "管理会社・行政書士・不動産会社向け",
    features: ["全対象地域", "変更前後の比較", "CSV出力"],
  },
]

const mailto =
  "mailto:musehsh9@gmail.com?subject=" +
  encodeURIComponent("民泊条例ウォッチ 無料登録希望")

export default function Page() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col px-5">
      <header className="flex flex-col gap-6 py-12 sm:py-20">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">民泊ホスト・管理会社・行政書士向け</Badge>
          <span className="text-sm font-semibold tracking-wide">
            民泊条例ウォッチ
          </span>
        </div>
        <h1 className="text-4xl font-bold leading-[1.2] tracking-tight sm:text-5xl sm:leading-[1.15]">
          自分の物件の地域で
          <br />
          民泊ルールが変わったら、
          <br />
          通知します。
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          民泊・旅館業のルールは自治体ごとに違い、改正の情報も各自治体のサイトに散らばっています。見落とすと営業日数や事業継続に直結します。登録した地域の条例改正・意見公募・施行を、段階ごとにメールでお知らせします。
        </p>
        <div className="flex flex-col items-stretch gap-3 sm:items-start">
          <Button asChild size="lg" className="h-12 w-full px-8 text-base sm:w-auto">
            <a href={mailto}>無料で登録する</a>
          </Button>
          <p className="text-sm text-muted-foreground">
            まずは無料の月1回まとめから。いつでも解除できます。
          </p>
        </div>
      </header>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-semibold tracking-tight">
            直近の改正の動き
          </h2>
          <p className="text-sm text-muted-foreground">
            実際に公表・施行された動きです。通知では原文リンクを添えて、検討中・意見公募中・議会提出・可決・公布・施行の段階ごとに知らせます。
          </p>
        </div>
        <div className="flex flex-col gap-3">
          {movements.map((m) => (
            <Card key={`${m.city}-${m.date}-${m.stage}`}>
              <CardHeader className="gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{m.stage}</Badge>
                  {m.date && (
                    <span className="text-sm text-muted-foreground">
                      {m.date}
                    </span>
                  )}
                </div>
                <CardTitle className="text-base">{m.city}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {m.body}
                </p>
                <p className="pt-2 text-sm">
                  <a
                    href={m.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground underline underline-offset-4"
                  >
                    公式ページ（原文）
                  </a>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4 py-12">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-semibold tracking-tight">料金</h2>
          <p className="text-sm text-muted-foreground">
            対象はまず東京23区、大阪市、京都市、札幌市、福岡市など約30自治体から始めます。
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {plans.map((plan) => (
            <Card key={plan.name}>
              <CardHeader className="gap-1">
                <CardTitle className="text-base">{plan.name}</CardTitle>
                <p className="text-2xl font-bold tracking-tight">{plan.price}</p>
                <CardDescription>{plan.target}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                  {plan.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="flex flex-col items-stretch gap-3 pt-2 sm:items-start">
          <Button asChild size="lg" className="h-12 w-full px-8 text-base sm:w-auto">
            <a href={mailto}>無料で登録する</a>
          </Button>
        </div>
      </section>

      <Separator />

      <footer className="flex flex-col gap-3 py-10 text-sm text-muted-foreground">
        <p>
          本サービスは公開情報の通知であり、個別の適法性判断や届出書類の作成は行いません。情報の網羅性は保証しません。最終確認は各自治体の原文でお願いします。
        </p>
        <p>
          運営者：平井悠貴
          <br />
          住所：〒643-0053 和歌山県有田郡広川町河瀬236
          <br />
          連絡先：musehsh9@gmail.com
        </p>
      </footer>
    </div>
  )
}
