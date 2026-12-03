// Translated privacy policies. The English page (app/privacy/page.tsx) is the
// authoritative version. When it changes, update these translations too.
import type { PrivacyDocContent } from '@/components/legal/PrivacyDoc';

const EMAIL = 'support@spendler.app';

export const PRIVACY_DE: PrivacyDocContent = {
  lang: 'de',
  homeHref: '/de',
  download: 'App laden',
  eyebrow: 'Rechtliches',
  title: 'Datenschutzerklärung',
  updated: 'Zuletzt aktualisiert: 3. Dezember 2026',
  translationNote:
    'Dies ist eine Übersetzung. Bei Abweichungen gilt die [englische Fassung](/privacy).',
  intro: [
    'Spendler ist eine App für persönliche Finanzen. Du vertraust uns deine Finanzdaten an – das nehmen wir ernst. Diese Erklärung beschreibt genau, welche Daten wir erheben, warum wir sie erheben, wo sie gespeichert werden und was wir niemals damit tun.',
    'Kurz gesagt: **Deine Finanzdaten gehören dir. Wir verkaufen sie nicht, wir nutzen sie nicht für Werbung und wir geben sie an niemanden weiter – außer an die technischen Dienstleister, die für den Betrieb der App notwendig sind.**',
  ],
  sections: [
    {
      title: '1. Welche Daten wir erheben',
      blocks: [
        {
          sub: 'Konto- und Identitätsdaten',
          blocks: [
            'Wenn du ein Konto erstellst, erheben wir:',
            {
              ul: [
                '**E-Mail-Adresse** – zur Anmeldung und um dich zu kontaktieren, wenn du dich an den Support wendest',
                '**Name** – wird in der App angezeigt; optional',
                '**Profilbild** – optional; falls hinterlegt, wird es auf unseren Servern gespeichert',
                '**Authentifizierungs-Tokens** – sicher auf deinem Gerät über die iOS Secure Enclave (SecureStore) gespeichert; werden niemals an Dritte gesendet',
              ],
            },
            'Wir erheben weder deine Telefonnummer noch dein Geburtsdatum, Ausweisdaten oder andere personenbezogene Identifikationsmerkmale.',
          ],
        },
        {
          sub: 'Finanzdaten, die du eingibst',
          blocks: [
            'Alles, was du in Spendler einträgst, wird unter deinem Konto auf unseren Servern gespeichert:',
            {
              ul: [
                '**Buchungen** – Titel, Betrag, Datum, Notizen, Kategorie, Konto, Lesezeichen-Status',
                '**Kassenbon-Fotos** – Fotos, die du zum Erfassen von Belegen aufnimmst; gespeichert bei Cloudflare R2 (siehe Abschnitt 4)',
                '**Konten** – Namen, Arten (Bargeld, Bank, Kreditkarte, digitale Geldbörse) und Salden, die du manuell einträgst',
                '**Kategorien** – Standardkategorien und eigene Kategorien',
                '**Budgets** – monatliche Ausgabenlimits pro Kategorie',
                '**Sparziele** – Namen, Zielbeträge und bereits gesparte Beträge',
                '**Wiederkehrende Zahlungen** – Namen von Abos, Beträge, Abrechnungsdaten und Intervalle',
                '**Personen & Schulden** – Namen und Beträge, die du für geteilte Ausgaben erfasst',
              ],
            },
            'Alle Finanzdaten werden **manuell von dir eingegeben**. Wir verbinden uns nie mit deiner Bank, lesen keine SMS und greifen auf kein externes Finanzkonto zu.',
          ],
        },
        {
          sub: 'Einstellungen',
          blocks: [
            {
              ul: [
                'Deine gewählte Währung (aus über 25 unterstützten Währungen)',
                'Benachrichtigungseinstellungen (tägliche Erinnerung an/aus, Wochenbericht an/aus)',
                'Einstellung zur Erfassung von Einnahmen',
                'Einstellung „Kontostand ausblenden“',
                'Abo-Status (monatlich oder jährlich)',
              ],
            },
          ],
        },
        {
          sub: 'Geräte- und Sitzungsdaten',
          blocks: [
            {
              ul: [
                '**Gerätekennungen** – werden von RevenueCat genutzt, um deinen In-App-Kauf deinem Konto zuzuordnen',
                '**Sitzungs-Tokens** – kurzlebige Tokens, die dich angemeldet halten; gespeichert im SecureStore des Geräts',
                '**App-Version** – für Support und Kompatibilität',
              ],
            },
          ],
        },
        {
          sub: 'Was wir NICHT erheben',
          blocks: [
            {
              ul: [
                'Standortdaten',
                'Kontakte',
                'Browserverlauf oder Web-Aktivitäten',
                'Daten aus anderen Apps',
                'Genauen oder ungefähren Gerätestandort',
                'Werbe-IDs (IDFA/GAID)',
                'Tastatureingaben oder Verhaltensanalysen',
              ],
            },
          ],
        },
      ],
    },
    {
      title: '2. Warum wir diese Daten erheben',
      blocks: [
        {
          table: {
            head: ['Daten', 'Zweck'],
            rows: [
              ['E-Mail & Authentifizierungs-Tokens', 'Anmeldung, Kontosicherheit, Support-Anfragen'],
              ['Finanzdaten', 'Kernfunktionen der App – Anzeige deiner Ausgaben, Budgets und Ziele'],
              ['Kassenbon-Fotos', 'Scannen von Belegen und Texterkennung (OCR)'],
              ['Benachrichtigungseinstellungen', 'Planung lokaler Benachrichtigungen auf dem Gerät (kein Push-Server – Benachrichtigungen laufen vollständig auf deinem Gerät)'],
              ['Gewählte Währung', 'Darstellung aller Beträge in deiner Währung'],
              ['Abo-Status', 'Freischaltung der Premium-Funktionen'],
              ['RevenueCat-Gerätekennung', 'Prüfen und Wiederherstellen deines In-App-Kaufs'],
            ],
          },
        },
        'Wir nutzen deine Daten niemals für Werbung, Profilbildung oder den Verkauf an Datenhändler.',
      ],
    },
    {
      title: '3. Wie deine Daten gespeichert werden',
      blocks: [
        'Alle deine Daten werden bei **Convex** gespeichert, einer serverlosen Cloud-Datenbank. Die Daten sind bei der Übertragung (TLS) und im Ruhezustand verschlüsselt. Deine Daten sind logisch über deine Nutzer-ID getrennt – kein anderer Nutzer kann auf sie zugreifen.',
        'Kassenbon-Fotos werden im Objektspeicher von **Cloudflare R2** abgelegt; der Zugriff wird über unser Backend gesteuert. Die Bilder sind nicht öffentlich zugänglich.',
        'Sensible Daten (Sitzungs-Tokens, Abo-Cache) werden auf deinem Gerät im **iOS SecureStore** gespeichert, der die Secure Enclave des Geräts für hardwaregestützte Verschlüsselung nutzt.',
        '**Offline-Warteschlange:** Wenn du offline eine Buchung hinzufügst, wird sie vorübergehend im lokalen Speicher des Geräts (AsyncStorage) abgelegt und synchronisiert, sobald wieder eine Verbindung besteht. Diese lokale Warteschlange wird nach der Synchronisierung geleert.',
      ],
    },
    {
      title: '4. Dienste von Drittanbietern',
      blocks: [
        'Für den Betrieb der App nutzen wir wenige, vertrauenswürdige Dienste. Das erhält jeder von ihnen:',
        {
          sub: 'Convex (Datenbank)',
          blocks: [
            '**Was sie erhalten:** Alle deine Finanzdaten, Einstellungen und Kontoinformationen.',
            '**Warum:** Das ist unser Backend – hier liegen alle Daten.',
            '**Datenschutzerklärung:** [convex.dev/privacy](https://www.convex.dev/privacy)',
          ],
        },
        {
          sub: 'Better Auth (Authentifizierung)',
          blocks: [
            '**Was sie erhalten:** Deine E-Mail-Adresse, deinen Namen, dein Profilbild (falls hinterlegt) und gehashte Zugangsdaten.',
            '**Warum:** Sichere Anmeldung und Sitzungsverwaltung.',
          ],
        },
        {
          sub: 'RevenueCat (Abo-Verwaltung)',
          blocks: [
            '**Was sie erhalten:** Eine anonymisierte Nutzer-ID und In-App-Kaufereignisse von Apple.',
            '**Warum:** Um dein Abo zu prüfen und Käufe wiederherzustellen.',
            '**Datenschutzerklärung:** [revenuecat.com/privacy](https://www.revenuecat.com/privacy)',
            '**Hinweis:** RevenueCat erhält weder deine Finanzdaten noch deine E-Mail-Adresse.',
          ],
        },
        {
          sub: 'Cloudflare R2 (Speicherung von Kassenbon-Fotos)',
          blocks: [
            '**Was sie erhalten:** Kassenbon-Fotos, die du beim Scannen von Belegen hochlädst.',
            '**Warum:** Um die Fotos zu speichern, die zu deinen Buchungen gehören.',
            '**Datenschutzerklärung:** [cloudflare.com/privacypolicy](https://www.cloudflare.com/privacypolicy/)',
          ],
        },
        {
          sub: 'Apple App Store',
          blocks: [
            '**Was sie erhalten:** Kaufdaten zur Prüfung deines Abos.',
            '**Warum:** Erforderlich für In-App-Käufe unter iOS.',
            '**Datenschutzerklärung:** [apple.com/legal/privacy](https://www.apple.com/legal/privacy/)',
          ],
        },
        {
          sub: 'Website-Analyse (spendler.app)',
          blocks: [
            '**Was sie erhalten:** Aufgerufene Seiten unserer Website, Klicks auf App-Store-Buttons, die Website, von der du kommst, Browsertyp und ungefähres Land.',
            '**Wer:** PostHog (Produktanalyse) und Vercel Web Analytics (Website-Hosting).',
            '**Warum:** Um zu verstehen, welche Seiten hilfreich sind und wie Besucher die App finden.',
            '**Keine Cookies:** Beide Dienste arbeiten ohne Cookies und ohne lokalen Speicher. PostHog nutzt deine IP-Adresse nur kurz, um einen anonymen Besucher-Code zu bilden, der sich jeden Tag ändert. Wir erstellen keine Profile und verfolgen dich nicht über andere Websites. Das gilt nur für die Website, nicht für die App.',
            '**Datenschutzerklärungen:** [posthog.com/privacy](https://posthog.com/privacy) · [vercel.com/legal/privacy-policy](https://vercel.com/legal/privacy-policy)',
          ],
        },
        '**App-Analyse (PostHog):** In der App zählen wir einige wenige anonyme Ereignisse: App geöffnet, welcher Einführungsbildschirm erreicht wurde, Anmeldebildschirm angezeigt, Abo-Bildschirm angezeigt oder geschlossen und Abo gekauft (nur die Art des Abos). Diese Ereignisse enthalten niemals Beträge, Buchungen, Kategorien, Notizen, deinen Namen, deine E-Mail-Adresse oder etwas, das du eingibst. Sie sind nicht mit deinem Konto verknüpft und werden nie für Werbung oder Tracking verwendet. Du kannst das jederzeit unter Einstellungen → Anonyme Nutzungsdaten teilen ausschalten. Wir nutzen weder Google Analytics, Firebase Analytics, Mixpanel, Amplitude, Sentry noch andere Analysedienste.',
      ],
    },
    {
      title: '5. Weitergabe von Daten',
      blocks: [
        '**Wir verkaufen deine Daten nicht.**',
        '**Wir geben deine Daten nicht an Werbetreibende weiter.**',
        '**Wir geben deine Daten nicht an Datenhändler weiter.**',
        'Deine Daten verlassen unsere Systeme nur in folgenden Fällen:',
        {
          ol: [
            '**Technische Dienstleister** aus Abschnitt 4 – soweit für den Betrieb der App unbedingt erforderlich',
            '**Gesetzliche Verpflichtung** – wenn uns ein gültiger Gerichtsbeschluss oder ein rechtliches Verfahren zur Herausgabe verpflichtet; wir informieren dich, soweit dies gesetzlich zulässig ist',
            '**Übertragung des Unternehmens** – wird Spendler übernommen, gehen deine Daten unter denselben Datenschutzzusagen auf den neuen Eigentümer über; du wirst vorab informiert',
          ],
        },
      ],
    },
    {
      title: '6. Benachrichtigungen',
      blocks: [
        'Spendler sendet drei Arten von Benachrichtigungen – alle sind **lokale Benachrichtigungen**, die auf deinem Gerät geplant werden. Wir betreiben keinen Push-Server.',
        {
          ul: [
            '**Tägliche Erinnerung** (20:00 Uhr) – erinnert dich daran, die heutigen Ausgaben einzutragen',
            '**Wochenbericht** (Sonntag, 10:00 Uhr) – lädt dich ein, auf deine Woche zurückzublicken',
            '**Erinnerungen an wiederkehrende Zahlungen** – einen Tag bevor ein erfasstes Abo verlängert wird',
          ],
        },
        'Alle Benachrichtigungen kannst du einzeln oder komplett unter Einstellungen → Benachrichtigungen deaktivieren. Das Deaktivieren hat keinen Einfluss auf die Funktionen der App.',
      ],
    },
    {
      title: '7. Deine Rechte und Kontrollmöglichkeiten',
      blocks: [
        {
          sub: 'Konto löschen',
          blocks: [
            'Unter Einstellungen → Konto löschen werden dauerhaft und unwiderruflich gelöscht:',
            {
              ul: [
                'Alle Buchungen, Konten, Kategorien, Budgets und Ziele',
                'Alle wiederkehrenden Zahlungen, Regeln und gespeicherten Schulden',
                'Alle Einstellungen',
                'Dein Anmeldedatensatz und deine Sitzungs-Tokens',
              ],
            },
            'Die Löschung ist vollständig. Nach der Kontolöschung bewahren wir keine „vorläufig gelöschten“ Datensätze auf.',
          ],
        },
        {
          sub: 'Zugriff auf deine Daten',
          blocks: ['Alle deine Daten siehst du direkt in der App. Es gibt keine versteckten Daten über dich, die du nicht einsehen kannst.'],
        },
        {
          sub: 'Datenexport',
          blocks: [`Eine Exportfunktion bieten wir derzeit nicht an. Wenn du vor der Löschung deines Kontos eine Kopie deiner Daten möchtest, schreib eine E-Mail an ${EMAIL} – wir stellen sie dir innerhalb von 14 Tagen im CSV-Format bereit.`],
        },
        {
          sub: 'Daten berichtigen',
          blocks: ['Du kannst jede Buchung, jedes Konto, jede Kategorie, jedes Budget und jedes Ziel direkt in der App bearbeiten oder löschen.'],
        },
        {
          sub: 'Einwilligung widerrufen',
          blocks: ['Du kannst dein Konto jederzeit löschen. Mit der Löschung endet die Verarbeitung deiner Daten nach dieser Erklärung.'],
        },
      ],
    },
    {
      title: '8. Speicherdauer',
      blocks: [
        {
          ul: [
            '**Aktive Konten:** Die Daten werden gespeichert, solange dein Konto aktiv ist',
            '**Abgelaufene Abos:** Deine Daten bleiben auch nach Ablauf deines Abos erhalten; du verlierst lediglich den Zugriff auf die Premium-Funktionen. Deine Daten werden beim Ablauf nicht gelöscht.',
            '**Gelöschte Konten:** Alle Daten werden bei der Kontolöschung sofort und dauerhaft gelöscht',
            '**Kassenbon-Fotos:** Werden gelöscht, wenn die zugehörige Buchung oder dein Konto gelöscht wird',
          ],
        },
      ],
    },
    {
      title: '9. Datenschutz bei Kindern',
      blocks: [`Spendler richtet sich nicht an Kinder unter 13 Jahren. Wir erheben wissentlich keine Daten von Personen unter 13 Jahren. Wenn du glaubst, dass ein Kind ein Konto erstellt hat, kontaktiere ${EMAIL} – wir löschen das Konto umgehend.`],
    },
    {
      title: '10. Sicherheit',
      blocks: [
        'Wir schützen deine Daten durch:',
        {
          ul: [
            'TLS-Verschlüsselung für alle übertragenen Daten',
            'Verschlüsselung im Ruhezustand bei Convex und Cloudflare R2',
            'Hardwaregestützten SecureStore für sensible Daten auf dem Gerät',
            'Datenbankabfragen, die auf deinen Nutzer beschränkt sind (deine Daten sind über deine Nutzer-ID getrennt)',
            'Keine Analyse- oder Tracking-Skripte von Drittanbietern',
          ],
        },
        `Kein System ist vollkommen sicher. Wenn du eine Sicherheitslücke entdeckst, melde sie bitte verantwortungsvoll an ${EMAIL}.`,
      ],
    },
    {
      title: '11. Änderungen dieser Erklärung',
      blocks: ['Bei wesentlichen Änderungen dieser Erklärung informieren wir dich vor deren Inkrafttreten über eine Mitteilung in der App. Wenn du die App nach dem Inkrafttreten weiter nutzt, gilt dies als Zustimmung zur aktualisierten Erklärung.'],
    },
    {
      title: '12. Kontakt',
      blocks: [
        'Fragen zu dieser Datenschutzerklärung:',
        { contact: { name: 'Spendler', email: EMAIL, note: 'Wir antworten in der Regel innerhalb von 2 Werktagen.' } },
      ],
    },
  ],
  footer: {
    rights: 'Alle Rechte vorbehalten.',
    privacy: 'Datenschutz',
    privacyHref: '/de/privacy',
    terms: 'Nutzungsbedingungen',
    support: 'Support',
    supportHref: '/de/support',
  },
};

export const PRIVACY_JA: PrivacyDocContent = {
  lang: 'ja',
  homeHref: '/ja',
  download: 'アプリを入手',
  eyebrow: '法的情報',
  title: 'プライバシーポリシー',
  updated: '最終更新日：2026年12月3日',
  translationNote: '本ページは翻訳です。内容に相違がある場合は[英語版](/privacy)が優先されます。',
  intro: [
    'Spendlerは個人向けの家計管理アプリです。ユーザーの皆さまから大切なお金の情報をお預かりしていることを、私たちは真剣に受け止めています。このポリシーでは、私たちがどのような情報を収集し、なぜ収集し、どこに保存し、決して何をしないのかを具体的にご説明します。',
    '要点：**あなたのお金のデータはあなたのものです。私たちはデータを販売せず、広告に利用せず、アプリの運営に必要なインフラ事業者を除き、誰とも共有しません。**',
  ],
  sections: [
    {
      title: '1. 収集する情報',
      blocks: [
        {
          sub: 'アカウント・本人に関する情報',
          blocks: [
            'アカウントを作成すると、次の情報を収集します。',
            {
              ul: [
                '**メールアドレス** – ログインのため、またサポートへのお問い合わせ時にご連絡するために使用します',
                '**名前** – アプリ内に表示されます（任意）',
                '**プロフィール写真** – 任意。登録した場合はサーバーに保存されます',
                '**認証トークン** – iOSのSecure Enclave（SecureStore）を使ってお使いの端末に安全に保存され、第三者に送信されることはありません',
              ],
            },
            '電話番号、生年月日、公的な身分証明書の情報など、その他の個人を特定する情報は収集しません。',
          ],
        },
        {
          sub: 'ユーザーが入力するお金の情報',
          blocks: [
            'Spendlerに入力した情報は、すべてあなたのアカウントに紐づけてサーバーに保存されます。',
            {
              ul: [
                '**取引** – タイトル、金額、日付、メモ、カテゴリ、口座、ブックマークの状態',
                '**レシート画像** – レシートを記録するために撮影した写真。Cloudflare R2に保存されます（第4項参照）',
                '**口座** – 名前、種類（現金、銀行、クレジットカード、電子マネー）、手入力した残高',
                '**カテゴリ** – 標準のカテゴリと、作成したカスタムカテゴリ',
                '**予算** – カテゴリごとの月の予算',
                '**貯金目標** – 目標名、目標金額、貯めた金額',
                '**定期的な支払い** – サブスクの名前、金額、請求日、支払い頻度',
                '**人と貸し借り** – 立て替えなどのために記録した名前と金額',
              ],
            },
            'お金の情報はすべて**ユーザーご自身が手入力したもの**です。銀行と連携したり、SMSを読み取ったり、外部の金融口座にアクセスしたりすることは一切ありません。',
          ],
        },
        {
          sub: '設定',
          blocks: [
            {
              ul: [
                '選択した通貨（25以上の対応通貨から選択）',
                '通知の設定（毎日のリマインダーのオン・オフ、週間レポートのオン・オフ）',
                '収入を記録するかどうかの設定',
                '残高を隠す設定',
                'サブスクリプションの状態（月額または年額）',
              ],
            },
          ],
        },
        {
          sub: '端末・セッションの情報',
          blocks: [
            {
              ul: [
                '**端末の識別子** – アプリ内課金をアカウントに紐づけるために、RevenueCatが使用します',
                '**セッショントークン** – ログイン状態を保つための短期間有効なトークン。端末のSecureStoreに保存されます',
                '**アプリのバージョン** – サポートと互換性の確認のために使用します',
              ],
            },
          ],
        },
        {
          sub: '収集しない情報',
          blocks: [
            {
              ul: [
                '位置情報',
                '連絡先',
                'ブラウザの履歴やWeb上の行動',
                '他のアプリのデータ',
                '端末の正確な位置またはおおよその位置',
                '広告識別子（IDFA/GAID）',
                'キー入力の記録や行動分析',
              ],
            },
          ],
        },
      ],
    },
    {
      title: '2. 情報を収集する理由',
      blocks: [
        {
          table: {
            head: ['情報', '目的'],
            rows: [
              ['メールアドレス・認証トークン', 'ログイン、アカウントの安全性、サポートへの対応'],
              ['お金の情報', 'アプリの基本機能（支出、予算、目標の表示）'],
              ['レシート画像', 'レシートの読み取りと文字認識（OCR）'],
              ['通知の設定', '端末内での通知のスケジュール（プッシュサーバーは使用せず、通知はすべて端末上で動作します）'],
              ['通貨の選択', 'すべての金額を選択した通貨で表示するため'],
              ['サブスクリプションの状態', 'プレミアム機能を利用できるかの判定'],
              ['RevenueCatの端末ID', 'アプリ内課金の確認と復元'],
            ],
          },
        },
        'お客様のデータを、広告、プロファイリング、データブローカーへの販売に利用することは一切ありません。',
      ],
    },
    {
      title: '3. データの保存方法',
      blocks: [
        'すべてのデータは、サーバーレスのクラウドデータベースである**Convex**に保存されます。データは通信中（TLS）も保存時も暗号化されます。データはユーザーIDによって論理的に分離されており、他のユーザーがあなたのデータにアクセスすることはできません。',
        'レシート画像は**Cloudflare R2**のオブジェクトストレージに保存され、アクセスは私たちのバックエンドを通じて管理されています。画像は一般には公開されません。',
        '機密性の高い情報（セッショントークン、サブスクリプションのキャッシュ）は、端末の**iOS SecureStore**に保存されます。SecureStoreは、端末のSecure Enclaveによるハードウェアベースの暗号化を利用しています。',
        '**オフライン時の保存：** オフラインで取引を追加した場合、端末のローカルストレージ（AsyncStorage）に一時的に保存され、通信が回復するとクラウドに同期されます。同期が完了すると、このローカルの一時データは削除されます。',
      ],
    },
    {
      title: '4. 外部サービス',
      blocks: [
        'アプリの運営には、信頼できる少数のサービスを利用しています。各サービスが受け取る情報は次のとおりです。',
        {
          sub: 'Convex（データベース）',
          blocks: [
            '**受け取る情報：** お金の情報、設定、アカウント情報のすべて。',
            '**理由：** 私たちのバックエンドであり、すべてのデータがここに保存されています。',
            '**プライバシーポリシー：** [convex.dev/privacy](https://www.convex.dev/privacy)',
          ],
        },
        {
          sub: 'Better Auth（認証）',
          blocks: [
            '**受け取る情報：** メールアドレス、名前、プロフィール写真（登録した場合）、ハッシュ化された認証情報。',
            '**理由：** 安全なログインとセッションの管理のため。',
          ],
        },
        {
          sub: 'RevenueCat（サブスクリプション管理）',
          blocks: [
            '**受け取る情報：** 匿名化されたユーザーIDと、Appleからのアプリ内課金のイベント。',
            '**理由：** サブスクリプションの確認と購入の復元のため。',
            '**プライバシーポリシー：** [revenuecat.com/privacy](https://www.revenuecat.com/privacy)',
            '**注：** RevenueCatがあなたのお金の情報やメールアドレスを受け取ることはありません。',
          ],
        },
        {
          sub: 'Cloudflare R2（レシート画像の保存）',
          blocks: [
            '**受け取る情報：** レシートを読み取る際にアップロードしたレシート画像。',
            '**理由：** 取引に添付されたレシートの写真を保存するため。',
            '**プライバシーポリシー：** [cloudflare.com/privacypolicy](https://www.cloudflare.com/privacypolicy/)',
          ],
        },
        {
          sub: 'Apple App Store',
          blocks: [
            '**受け取る情報：** サブスクリプションの確認のための購入記録。',
            '**理由：** iOSのアプリ内課金に必要なため。',
            '**プライバシーポリシー：** [apple.com/legal/privacy](https://www.apple.com/legal/privacy/)',
          ],
        },
        {
          sub: 'ウェブサイトのアクセス解析（spendler.app）',
          blocks: [
            '**受け取る情報：** ウェブサイトで閲覧されたページ、App Storeボタンのクリック、参照元のウェブサイト、ブラウザの種類、おおよその国。',
            '**提供元：** PostHog（プロダクト分析）とVercel Web Analytics（ウェブサイトのホスティング）。',
            '**理由：** どのページが役立っているか、訪問者がどのようにアプリを見つけているかを把握するため。',
            '**Cookie不使用：** どちらもCookieやローカルストレージを使用しません。PostHogはIPアドレスを一時的にのみ使用し、毎日変わる匿名の訪問者コードを作成します。個人のプロフィールを作成したり、他のウェブサイトをまたいで追跡したりすることはありません。これはウェブサイトのみに適用され、アプリには適用されません。',
            '**プライバシーポリシー：** [posthog.com/privacy](https://posthog.com/privacy) · [vercel.com/legal/privacy-policy](https://vercel.com/legal/privacy-policy)',
          ],
        },
        '**アプリの利用状況の分析（PostHog）：** アプリ内では、いくつかの匿名イベントのみを集計しています：アプリの起動、どの初期設定画面まで進んだか、サインイン画面の表示、サブスクリプション画面の表示・終了、サブスクリプションの購入（プランの種類のみ）。これらのイベントには、金額、取引、費目、メモ、お名前、メールアドレス、入力した内容は一切含まれません。アカウントとは紐づけられず、広告やトラッキングに使われることもありません。設定 →「匿名の利用データを共有」からいつでもオフにできます。Google Analytics、Firebase Analytics、Mixpanel、Amplitude、Sentryなど、その他の分析サービスは使用していません。',
      ],
    },
    {
      title: '5. データの共有',
      blocks: [
        '**データを販売することはありません。**',
        '**データを広告主と共有することはありません。**',
        '**データをデータブローカーと共有することはありません。**',
        'あなたのデータが私たちのシステムの外に出るのは、次の場合に限られます。',
        {
          ol: [
            '**インフラ事業者** – 第4項に記載した、アプリの運営に必要不可欠な事業者',
            '**法的な要請** – 開示を求める有効な裁判所の命令や法的手続きを受けた場合。法律で認められる範囲で、あなたにお知らせします',
            '**事業の譲渡** – Spendlerが買収された場合、データは同じプライバシー上の約束のもとで新しい所有者に引き継がれます。事前にお知らせします',
          ],
        },
      ],
    },
    {
      title: '6. 通知',
      blocks: [
        'Spendlerが送る通知は3種類で、すべて端末上でスケジュールされる**ローカル通知**です。プッシュ通知のサーバーは運用していません。',
        {
          ul: [
            '**毎日のリマインダー**（午後8時） – 今日の支出の記録を忘れないようにお知らせします',
            '**週間レポート**（日曜日 午前10時） – 1週間の振り返りをお知らせします',
            '**定期的な支払いのリマインダー** – 登録したサブスクが更新される1日前',
          ],
        },
        'すべての通知は、設定 → 通知 から個別に、またはまとめてオフにできます。通知をオフにしても、アプリの機能には影響しません。',
      ],
    },
    {
      title: '7. ユーザーの権利と管理',
      blocks: [
        {
          sub: 'アカウントの削除',
          blocks: [
            '設定 → アカウントを削除 を行うと、次の情報が完全かつ元に戻せない形で削除されます。',
            {
              ul: [
                'すべての取引、口座、カテゴリ、予算、目標',
                'すべての定期的な支払い、ルール、記録した貸し借り',
                'すべての設定',
                'ログイン情報とセッショントークン',
              ],
            },
            '削除は完全に行われます。アカウント削除後に、論理削除されたデータを保持することはありません。',
          ],
        },
        {
          sub: 'データの確認',
          blocks: ['あなたのデータはすべてアプリ内で直接確認できます。あなたが見ることのできない隠れたデータを、私たちが保持することはありません。'],
        },
        {
          sub: 'データのエクスポート',
          blocks: [`現在、データのエクスポート機能は提供していません。アカウントを削除する前にデータのコピーが必要な場合は、${EMAIL} までメールでご連絡ください。14日以内にCSV形式でお渡しします。`],
        },
        {
          sub: 'データの訂正',
          blocks: ['取引、口座、カテゴリ、予算、目標は、アプリ内からいつでも編集・削除できます。'],
        },
        {
          sub: '同意の撤回',
          blocks: ['アカウントはいつでも削除できます。アカウントを削除すると、このポリシーに基づくデータの処理は終了します。'],
        },
      ],
    },
    {
      title: '8. データの保存期間',
      blocks: [
        {
          ul: [
            '**有効なアカウント：** アカウントが有効な間、データを保存します',
            '**期限切れのサブスクリプション：** サブスクリプションの期限が切れてもデータは保存され、プレミアム機能が使えなくなるだけです。期限切れによってデータが削除されることはありません。',
            '**削除されたアカウント：** アカウントを削除すると、すべてのデータが直ちに完全に削除されます',
            '**レシート画像：** 関連する取引またはアカウントが削除されたときに削除されます',
          ],
        },
      ],
    },
    {
      title: '9. 子どものプライバシー',
      blocks: [`Spendlerは13歳未満のお子さまを対象としていません。13歳未満の方の情報を意図的に収集することはありません。お子さまがアカウントを作成したと思われる場合は、${EMAIL} までご連絡ください。直ちにアカウントを削除します。`],
    },
    {
      title: '10. セキュリティ',
      blocks: [
        '私たちは次の方法であなたのデータを保護しています。',
        {
          ul: [
            '通信中のすべてのデータをTLSで暗号化',
            'ConvexとCloudflare R2での保存時の暗号化',
            '端末内の機密データにハードウェアベースのSecureStoreを使用',
            'ユーザーごとに限定されたデータベースのクエリ（データはユーザーIDで分離）',
            '第三者の分析・トラッキングスクリプトは使用しない',
          ],
        },
        `完全に安全なシステムは存在しません。セキュリティ上の脆弱性を発見された場合は、${EMAIL} まで責任ある方法でご報告ください。`,
      ],
    },
    {
      title: '11. ポリシーの変更',
      blocks: ['このポリシーに重要な変更を加える場合は、変更の発効前にアプリ内のお知らせでご連絡します。発効日以降もアプリを使い続けた場合、更新後のポリシーに同意したものとみなされます。'],
    },
    {
      title: '12. お問い合わせ',
      blocks: [
        'このプライバシーポリシーに関するお問い合わせ：',
        { contact: { name: 'Spendler', email: EMAIL, note: '通常2営業日以内にご返信します。' } },
      ],
    },
  ],
  footer: {
    rights: 'All rights reserved.',
    privacy: 'プライバシーポリシー',
    privacyHref: '/ja/privacy',
    terms: '利用規約',
    support: 'サポート',
    supportHref: '/ja/support',
  },
};

export const PRIVACY_FR: PrivacyDocContent = {
  lang: 'fr',
  homeHref: '/fr',
  download: 'Télécharger',
  eyebrow: 'Mentions légales',
  title: 'Politique de confidentialité',
  updated: 'Dernière mise à jour : 3 décembre 2026',
  translationNote:
    'Ceci est une traduction. En cas de divergence, la [version anglaise](/privacy) fait foi.',
  intro: [
    'Spendler est une application de gestion des finances personnelles. Vous nous confiez vos données financières, et nous prenons cela très au sérieux. Cette politique explique précisément quelles données nous collectons, pourquoi, où elles sont stockées et ce que nous n’en ferons jamais.',
    'En bref : **vos données financières vous appartiennent. Nous ne les vendons pas, nous ne les utilisons pas à des fins publicitaires et nous ne les partageons avec personne, à l’exception des prestataires techniques indispensables au fonctionnement de l’application.**',
  ],
  sections: [
    {
      title: '1. Données collectées',
      blocks: [
        {
          sub: 'Données de compte et d’identité',
          blocks: [
            'Lorsque vous créez un compte, nous collectons :',
            {
              ul: [
                '**Adresse e-mail** – pour vous authentifier et vous répondre si vous contactez le support',
                '**Nom** – affiché dans l’application ; facultatif',
                '**Photo de profil** – facultative ; si vous en ajoutez une, elle est stockée sur nos serveurs',
                '**Jetons d’authentification** – stockés de manière sécurisée sur votre appareil via la Secure Enclave d’iOS (SecureStore) ; jamais transmis à des tiers',
              ],
            },
            'Nous ne collectons ni votre numéro de téléphone, ni votre date de naissance, ni vos pièces d’identité, ni aucune autre information permettant de vous identifier personnellement.',
          ],
        },
        {
          sub: 'Données financières que vous saisissez',
          blocks: [
            'Tout ce que vous ajoutez dans Spendler est stocké sur nos serveurs, rattaché à votre compte :',
            {
              ul: [
                '**Opérations** – libellé, montant, date, notes, catégorie, compte, statut de favori',
                '**Photos de tickets** – photos prises pour enregistrer vos tickets de caisse ; stockées sur Cloudflare R2 (voir section 4)',
                '**Comptes** – noms, types (espèces, banque, carte de crédit, portefeuille numérique) et soldes saisis manuellement',
                '**Catégories** – catégories par défaut et catégories personnalisées',
                '**Budgets** – limites de dépenses mensuelles par catégorie',
                '**Objectifs d’épargne** – noms, montants cibles et montants épargnés',
                '**Paiements récurrents** – noms des abonnements, montants, dates de prélèvement et fréquences',
                '**Personnes et dettes** – noms et montants suivis pour les dépenses partagées',
              ],
            },
            'Toutes les données financières sont **saisies manuellement par vous**. Nous ne nous connectons jamais à votre banque, ne lisons pas vos SMS et n’accédons à aucun compte financier externe.',
          ],
        },
        {
          sub: 'Préférences et paramètres',
          blocks: [
            {
              ul: [
                'La devise choisie (parmi plus de 25 devises prises en charge)',
                'Les préférences de notification (rappel quotidien activé/désactivé, rapport hebdomadaire activé/désactivé)',
                'L’option de suivi des revenus',
                'L’option de masquage du solde',
                'Le statut de l’abonnement (mensuel ou annuel)',
              ],
            },
          ],
        },
        {
          sub: 'Données de l’appareil et de session',
          blocks: [
            {
              ul: [
                '**Identifiants de l’appareil** – utilisés par RevenueCat pour associer votre achat intégré à votre compte',
                '**Jetons de session** – jetons de courte durée qui vous maintiennent connecté ; stockés dans le SecureStore de l’appareil',
                '**Version de l’application** – à des fins de support et de compatibilité',
              ],
            },
          ],
        },
        {
          sub: 'Ce que nous ne collectons PAS',
          blocks: [
            {
              ul: [
                'Données de localisation',
                'Contacts',
                'Historique de navigation ou activité web',
                'Données provenant d’autres applications',
                'Localisation précise ou approximative de l’appareil',
                'Identifiants publicitaires (IDFA/GAID)',
                'Enregistrement des frappes ou analyses comportementales',
              ],
            },
          ],
        },
      ],
    },
    {
      title: '2. Pourquoi nous les collectons',
      blocks: [
        {
          table: {
            head: ['Données', 'Finalité'],
            rows: [
              ['E-mail et jetons d’authentification', 'Connexion, sécurité du compte, demandes de support'],
              ['Données financières', 'Fonctionnement de l’application : affichage de vos dépenses, budgets et objectifs'],
              ['Photos de tickets', 'Lecture des tickets et reconnaissance de texte (OCR)'],
              ['Préférences de notification', 'Programmation des notifications locales sur l’appareil (pas de serveur push : les notifications fonctionnent entièrement sur votre appareil)'],
              ['Devise choisie', 'Affichage de tous les montants dans votre devise'],
              ['Statut de l’abonnement', 'Accès aux fonctionnalités premium'],
              ['Identifiant d’appareil RevenueCat', 'Vérification et restauration de votre achat intégré'],
            ],
          },
        },
        'Nous n’utilisons jamais vos données à des fins publicitaires, de profilage ou de revente à des courtiers en données.',
      ],
    },
    {
      title: '3. Stockage de vos données',
      blocks: [
        'Toutes vos données sont stockées chez **Convex**, une base de données cloud sans serveur. Les données sont chiffrées en transit (TLS) et au repos. Vos données sont isolées logiquement par votre identifiant utilisateur : aucun autre utilisateur ne peut y accéder.',
        'Les photos de tickets sont stockées sur le stockage objet **Cloudflare R2**, avec un accès contrôlé par notre backend. Les images ne sont pas accessibles publiquement.',
        'Les éléments sensibles (jetons de session, cache d’abonnement) sont stockés sur votre appareil dans le **SecureStore d’iOS**, qui utilise la Secure Enclave de l’appareil pour un chiffrement matériel.',
        '**File d’attente hors ligne :** si vous ajoutez une opération hors ligne, elle est temporairement stockée dans le stockage local de l’appareil (AsyncStorage), puis synchronisée avec le cloud lorsque la connexion revient. Cette file locale est vidée une fois la synchronisation terminée.',
      ],
    },
    {
      title: '4. Services tiers',
      blocks: [
        'Nous utilisons un petit nombre de services de confiance pour faire fonctionner l’application. Voici ce que chacun reçoit :',
        {
          sub: 'Convex (base de données)',
          blocks: [
            '**Ce qu’ils reçoivent :** l’ensemble de vos données financières, préférences et informations de compte.',
            '**Pourquoi :** c’est notre backend ; toutes les données y sont stockées.',
            '**Leur politique de confidentialité :** [convex.dev/privacy](https://www.convex.dev/privacy)',
          ],
        },
        {
          sub: 'Better Auth (authentification)',
          blocks: [
            '**Ce qu’ils reçoivent :** votre e-mail, votre nom, votre photo de profil (si vous en avez ajouté une) et vos identifiants hachés.',
            '**Pourquoi :** connexion sécurisée et gestion des sessions.',
          ],
        },
        {
          sub: 'RevenueCat (gestion des abonnements)',
          blocks: [
            '**Ce qu’ils reçoivent :** un identifiant utilisateur anonymisé et les événements d’achat intégré transmis par Apple.',
            '**Pourquoi :** vérifier votre abonnement et restaurer vos achats.',
            '**Leur politique de confidentialité :** [revenuecat.com/privacy](https://www.revenuecat.com/privacy)',
            '**À noter :** RevenueCat ne reçoit ni vos données financières ni votre adresse e-mail.',
          ],
        },
        {
          sub: 'Cloudflare R2 (stockage des photos de tickets)',
          blocks: [
            '**Ce qu’ils reçoivent :** les photos de tickets que vous envoyez lors de la lecture d’un ticket.',
            '**Pourquoi :** stocker les photos associées à vos opérations.',
            '**Leur politique de confidentialité :** [cloudflare.com/privacypolicy](https://www.cloudflare.com/privacypolicy/)',
          ],
        },
        {
          sub: 'Apple App Store',
          blocks: [
            '**Ce qu’ils reçoivent :** les enregistrements d’achat nécessaires à la vérification de l’abonnement.',
            '**Pourquoi :** obligatoire pour les achats intégrés sur iOS.',
            '**Leur politique de confidentialité :** [apple.com/legal/privacy](https://www.apple.com/legal/privacy/)',
          ],
        },
        {
          sub: 'Mesure d’audience du site (spendler.app)',
          blocks: [
            '**Ce qu’ils reçoivent :** les pages consultées sur notre site, les clics sur les boutons App Store, le site d’où vous venez, le type de navigateur et le pays approximatif.',
            '**Qui :** PostHog (analyse de produit) et Vercel Web Analytics (hébergement du site).',
            '**Pourquoi :** comprendre quelles pages sont utiles et comment les visiteurs découvrent l’application.',
            '**Sans cookies :** ces deux services fonctionnent sans cookies ni stockage local. PostHog n’utilise votre adresse IP qu’un bref instant pour créer un code visiteur anonyme qui change chaque jour. Nous ne créons pas de profils et ne vous suivons pas sur d’autres sites. Cela concerne uniquement le site web, pas l’application.',
            '**Leurs politiques de confidentialité :** [posthog.com/privacy](https://posthog.com/privacy) · [vercel.com/legal/privacy-policy](https://vercel.com/legal/privacy-policy)',
          ],
        },
        '**Mesure d’utilisation de l’application (PostHog) :** dans l’application, nous comptons quelques événements anonymes : ouverture de l’application, écran d’introduction atteint, écran de connexion affiché, écran d’abonnement affiché ou fermé et abonnement acheté (type de formule uniquement). Ces événements ne contiennent jamais de montants, de transactions, de catégories, de notes, votre nom, votre e-mail ni ce que vous saisissez. Ils ne sont pas liés à votre compte et ne servent jamais à la publicité ni au pistage. Vous pouvez désactiver cette mesure à tout moment dans Réglages → Partager des données d’utilisation anonymes. Nous n’utilisons ni Google Analytics, ni Firebase Analytics, ni Mixpanel, ni Amplitude, ni Sentry, ni aucun autre service d’analyse.',
      ],
    },
    {
      title: '5. Partage des données',
      blocks: [
        '**Nous ne vendons pas vos données.**',
        '**Nous ne partageons pas vos données avec des annonceurs.**',
        '**Nous ne partageons pas vos données avec des courtiers en données.**',
        'Vos données ne quittent nos systèmes que dans les cas suivants :',
        {
          ol: [
            '**Prestataires techniques** listés à la section 4 – strictement nécessaires au fonctionnement de l’application',
            '**Obligation légale** – si nous recevons une décision de justice ou une procédure légale valable exigeant leur communication ; nous vous en informerons dans la mesure où la loi le permet',
            '**Cession** – si Spendler est racheté, vos données seront transférées au nouveau propriétaire avec les mêmes engagements de confidentialité ; vous en serez informé à l’avance',
          ],
        },
      ],
    },
    {
      title: '6. Notifications',
      blocks: [
        'Spendler envoie trois types de notifications, toutes des **notifications locales** programmées sur votre appareil. Nous n’utilisons pas de serveur de notifications push.',
        {
          ul: [
            '**Rappel quotidien** (20 h) – pour penser à noter vos dépenses du jour',
            '**Rapport hebdomadaire** (dimanche, 10 h) – pour faire le point sur votre semaine',
            '**Rappels de paiements récurrents** – la veille du renouvellement d’un abonnement suivi',
          ],
        },
        'Toutes les notifications peuvent être désactivées individuellement ou en totalité dans Réglages → Notifications. Les désactiver n’affecte aucune fonctionnalité de l’application.',
      ],
    },
    {
      title: '7. Vos droits et vos choix',
      blocks: [
        {
          sub: 'Supprimer votre compte',
          blocks: [
            'Réglages → Supprimer le compte supprime de façon définitive et irréversible :',
            {
              ul: [
                'Toutes les opérations, comptes, catégories, budgets et objectifs',
                'Tous les paiements récurrents, règles et dettes enregistrées',
                'Toutes les préférences et tous les paramètres',
                'Votre dossier d’authentification et vos jetons de session',
              ],
            },
            'La suppression est complète. Nous ne conservons aucun enregistrement « supprimé logiquement » après la suppression du compte.',
          ],
        },
        {
          sub: 'Accéder à vos données',
          blocks: ['Toutes vos données sont visibles directement dans l’application. Nous ne détenons aucune donnée cachée vous concernant que vous ne pourriez pas voir.'],
        },
        {
          sub: 'Exporter vos données',
          blocks: [`Nous ne proposons pas encore de fonction d’export. Si vous souhaitez une copie de vos données avant de supprimer votre compte, écrivez-nous à ${EMAIL} : nous vous la fournirons au format CSV sous 14 jours.`],
        },
        {
          sub: 'Corriger vos données',
          blocks: ['Vous pouvez modifier ou supprimer toute opération, tout compte, toute catégorie, tout budget ou tout objectif directement dans l’application.'],
        },
        {
          sub: 'Retirer votre consentement',
          blocks: ['Vous pouvez supprimer votre compte à tout moment. La suppression du compte met fin au traitement des données prévu par cette politique.'],
        },
      ],
    },
    {
      title: '8. Durée de conservation',
      blocks: [
        {
          ul: [
            '**Comptes actifs :** les données sont conservées tant que votre compte est actif',
            '**Abonnements expirés :** vos données sont conservées même après l’expiration de votre abonnement ; vous perdez simplement l’accès aux fonctionnalités premium. Vos données ne sont pas supprimées à l’expiration.',
            '**Comptes supprimés :** toutes les données sont supprimées définitivement dès la suppression du compte',
            '**Photos de tickets :** supprimées lorsque l’opération associée ou votre compte est supprimé',
          ],
        },
      ],
    },
    {
      title: '9. Protection des enfants',
      blocks: [`Spendler ne s’adresse pas aux enfants de moins de 13 ans. Nous ne collectons pas sciemment de données concernant des personnes de moins de 13 ans. Si vous pensez qu’un enfant a créé un compte, contactez ${EMAIL} et nous supprimerons le compte immédiatement.`],
    },
    {
      title: '10. Sécurité',
      blocks: [
        'Nous protégeons vos données grâce à :',
        {
          ul: [
            'Le chiffrement TLS de toutes les données en transit',
            'Le chiffrement au repos chez Convex et Cloudflare R2',
            'Le SecureStore matériel pour les données sensibles stockées sur l’appareil',
            'Des requêtes de base de données limitées à chaque utilisateur (vos données sont isolées par identifiant utilisateur)',
            'L’absence de scripts d’analyse ou de suivi tiers',
          ],
        },
        `Aucun système n’est parfaitement sûr. Si vous découvrez une faille de sécurité, merci de la signaler de manière responsable à ${EMAIL}.`,
      ],
    },
    {
      title: '11. Modifications de cette politique',
      blocks: ['En cas de modification importante de cette politique, nous vous en informerons par une annonce dans l’application avant son entrée en vigueur. Continuer à utiliser l’application après la date d’entrée en vigueur vaut acceptation de la politique mise à jour.'],
    },
    {
      title: '12. Contact',
      blocks: [
        'Pour toute question sur cette politique de confidentialité :',
        { contact: { name: 'Spendler', email: EMAIL, note: 'Nous répondons généralement sous 2 jours ouvrés.' } },
      ],
    },
  ],
  footer: {
    rights: 'Tous droits réservés.',
    privacy: 'Confidentialité',
    privacyHref: '/fr/privacy',
    terms: 'Conditions',
    support: 'Support',
    supportHref: '/fr/support',
  },
};
