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
    body: "区内全域で営業日数を年120日に制限。新規制限区域（約7割）も施行され、既存施設にも適用されます。",
  },
  {
    date: "2026年11月24日〜12月23日",
    city: "京都市",
    stage: "意見募集中",
    body: "常駐義務や住居専用地域での営業日数ゼロなど、規制強化案の市民意見募集。2027年2月市会提出予定です。",
  },
  {
    date: "2026年12月1日〜",
    city: "江戸川区",
    stage: "意見募集中",
    body: "旅館業法施行条例の改正案について意見募集を開始しています。",
  },
  {
    date: "2026年11月4日",
    city: "大田区",
    stage: "意見募集結果公表",
    body: "住宅宿泊事業・旅館業の条例改正案の意見募集結果を公表。修正なしで、2027年度上半期に施行予定です。",
  },
  {
    date: "2026年10月30日",
    city: "大阪市",
    stage: "施行",
    body: "旅館業条例の改正が施行。常駐義務・構造制限・近隣周知が拡大されました。",
  },
  {
    date: "2026年10月15日〜11月13日",
    city: "新宿区",
    stage: "意見募集",
    body: "住居系地域では原則禁止、商業系は年120日とする規制強化案。既存施設にも2年後に適用する案です。",
  },
  {
    date: "2026年10月20日",
    city: "世田谷区",
    stage: "素案見直し",
    body: "改正素案を見直し、新規開設を原則認めない方向が示されました。",
  },
  {
    date: "2027年1月7日",
    city: "文京区",
    stage: "施行予定",
    body: "平日制限を区内全域へ拡大し、近隣説明会と国内代理人を義務化。可決・公布済みで、新規届出が対象です。",
  },
  {
    date: "2027年1月1日",
    city: "台東区",
    stage: "施行予定",
    body: "一部区域で新規の営業日数をゼロとする規制の施行が報じられています（平日営業制限は2026年10月1日施行済み）。",
  },
  {
    date: "2026年5月29日",
    city: "大阪市",
    stage: "受付終了",
    body: "特区民泊の新規・変更の受付が終了しました。",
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
                  <span className="text-sm text-muted-foreground">{m.date}</span>
                </div>
                <CardTitle className="text-base">{m.city}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {m.body}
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
