// TERRAFORM QUEST - questions.js
// All study questions for HashiCorp Certified: Terraform Associate 2026

window.QUESTIONS = {
  domain1: [
    {
      q: "IaC（Infrastructure as Code）の主な利点は？",
      options: ["手動設定が容易になる", "自動化・一貫性・バージョン管理が可能", "コストが常に削減される", "クラウドのみで使用可能"],
      answer: 1,
      hint: "IaCの核心は自動化により人的ミスを減らし、一貫したインフラを構築できること。Gitでコードとして管理できる。"
    },
    {
      q: "冪等性（Idempotency）とは何か？",
      options: ["毎回異なる結果を生成する特性", "一度しか実行できない操作", "同じ操作を何度実行しても同じ結果になる特性", "べき乗計算のアルゴリズム"],
      answer: 2,
      hint: "冪等性はTerraformの重要な特性。terraform applyを何度実行しても、既に望ましい状態なら変更しない。"
    },
    {
      q: "宣言型（Declarative）アプローチとは？",
      options: ["実行手順を順番に記述する", "「何を達成したいか」の最終状態を記述する", "命令型プログラミングの別名", "データベースのクエリ言語"],
      answer: 1,
      hint: "TerraformはDeclarative。「EC2インスタンスが1台欲しい」と書くだけで、Terraformが方法を決める。命令型は「どのように」を書く。"
    },
    {
      q: "インフラの「ドリフト（Drift）」とは？",
      options: ["インフラの移行作業", "コードと実際のインフラ状態の乖離", "クラウドプロバイダーの変更", "デプロイの遅延"],
      answer: 1,
      hint: "誰かがコンソールで手動変更すると、Terraformのコードと実際の状態がズレる。これがDrift。terraform planで検出できる。"
    },
    {
      q: "IaCでバージョン管理する最大の利点は？",
      options: ["ファイルサイズが小さくなる", "変更履歴・ロールバック・チームコラボレーション", "実行速度が向上する", "セキュリティが自動的に強化される"],
      answer: 1,
      hint: "Gitでインフラコードを管理すると、誰がいつ何を変更したか追跡でき、問題時にロールバックできる。"
    },
    {
      q: "プロビジョニング（Provisioning）とは？",
      options: ["アプリケーションのデプロイ", "ネットワークの監視", "インフラリソースの作成と設定", "データベースのバックアップ"],
      answer: 2,
      hint: "プロビジョニングはインフラ（サーバー、ネットワーク等）を用意すること。Terraformはこれを自動化する。"
    }
  ],

  domain2: [
    {
      q: "TerraformはどのタイプのIaCツールに分類される？",
      options: ["設定管理ツール", "インフラプロビジョニングツール", "コンテナオーケストレーション", "CI/CDツール"],
      answer: 1,
      hint: "Terraformはインフラのプロビジョニング専門。AnsibleやChefは設定管理（OSレベルの設定）が得意。役割が違う。"
    },
    {
      q: "TerraformとAnsibleの主な違いは？",
      options: ["Terraformは無料、Ansibleは有料", "Terraformはプロビジョニング、Ansibleは設定管理が得意", "Ansibleの方が新しいツール", "両者は全く同じ機能"],
      answer: 1,
      hint: "Terraform：インフラ作成（EC2起動など）。Ansible：サーバー内の設定（パッケージインストールなど）。補完関係にある。"
    },
    {
      q: "Terraformが「プロバイダー非依存」である意味は？",
      options: ["プロバイダー不要でインフラを管理", "複数のクラウドで同じツールを使用できる", "AWSのみに対応している", "プロバイダーの認証が不要"],
      answer: 1,
      hint: "TerraformはAWS、Azure、GCP、その他多数のプロバイダーに対応。同じHCL言語でマルチクラウド管理ができる。"
    },
    {
      q: "Terraform Stateファイルの主な目的は？",
      options: ["設定のバックアップ", "実際のインフラとTerraform設定のマッピング", "プロバイダーの認証情報の保存", "変数のデフォルト値の管理"],
      answer: 1,
      hint: "StateファイルはTerraformがどのリソースを管理しているかを記録する。これにより差分（変更点）を計算できる。"
    },
    {
      q: "2023年以降のTerraformのライセンスは？",
      options: ["MIT License", "Apache License 2.0", "Business Source License (BSL)", "GNU GPL v3"],
      answer: 2,
      hint: "HashiCorpは2023年8月にTerraformのライセンスをMPL 2.0からBSL 1.1に変更。OpenTofuはMPL 2.0フォークとして誕生。"
    },
    {
      q: "マルチクラウド戦略でTerraformを使う主なメリットは？",
      options: ["コストが自動最適化される", "単一ツールで複数プロバイダーを統一管理できる", "全クラウドで無料枠が増える", "セキュリティ問題が解決される"],
      answer: 1,
      hint: "AWS用にTerraform、Azure用に別ツール...ではなく、Terraform一つで全て管理。学習コストとツール管理が一本化できる。"
    }
  ],

  domain3: [
    {
      q: "terraform initコマンドは何をするか？",
      options: ["インフラを実際に作成する", "作業ディレクトリを初期化しプロバイダープラグインをDL", "設定ファイルの構文チェック", "ステートファイルのリセット"],
      answer: 1,
      hint: "terraform initは最初に実行するコマンド。.terraformディレクトリを作成し、必要なプロバイダープラグインをダウンロードする。"
    },
    {
      q: "Terraformにおける「プロバイダー」とは？",
      options: ["クラウドサービスの料金プラン", "AWS/Azure/GCPなどのAPIと対話するプラグイン", "Terraformの開発会社", "ネットワークのルーター"],
      answer: 1,
      hint: "プロバイダーはTerraformとクラウドAPIの橋渡し役。registry.terraform.ioから自動ダウンロードされる。"
    },
    {
      q: "resourceブロックとdataブロックの違いは？",
      options: ["どちらも同じ機能", "resourceは管理・作成、dataは既存リソースの参照のみ", "dataの方が高速に実行される", "resourceはAWSのみ使用可能"],
      answer: 1,
      hint: "resource：Terraformが作成・管理するリソース。data：既存リソースを読み取るだけ（変更しない）。例：data.aws_ami.latest"
    },
    {
      q: "terraform.tfvarsファイルの目的は？",
      options: ["プロバイダーの設定を行う", "変数の値を設定する", "出力値を定義する", "リソースの依存関係を記述する"],
      answer: 1,
      hint: ".tfvarsファイルは変数に値を代入するファイル。自動的に読み込まれる。secret.tfvarsのように機密情報を分けることも可能。"
    },
    {
      q: "outputブロックの目的は？",
      options: ["エラーメッセージを表示する", "リソースの属性値を外部に公開する", "変数のデフォルト値を設定する", "モジュールのバージョンを指定する"],
      answer: 1,
      hint: "outputはリソースのIPアドレスなどをterraform apply後に表示したり、モジュール間でデータを渡すために使う。"
    },
    {
      q: "localsブロックの用途は？",
      options: ["ローカルファイルの操作", "設定内で再利用できる名前付き値を定義する", "ローカル環境の変数を読み込む", "テスト用の一時変数"],
      answer: 1,
      hint: "locals {}で定義した値はlocal.nameで参照できる。同じ値を複数箇所で使う場合に便利。変数と違い外部から変更できない。"
    },
    {
      q: "required_providersブロックはどこに記述する？",
      options: ["resourceブロック内", "variableブロック内", "terraformブロック内", "providerブロック内"],
      answer: 2,
      hint: "terraform { required_providers { aws = { source = 'hashicorp/aws', version = '~> 5.0' } } } という形式で書く。"
    },
    {
      q: "Terraformの暗黙的な依存関係（Implicit Dependency）はどのように機能するか？",
      options: ["depends_onで明示的に設定する", "リソースの属性参照から自動的に検出される", "アルファベット順で決まる", "作成順に自動的に設定される"],
      answer: 1,
      hint: "リソースAがリソースBの属性を参照していると、TerraformはBをAより先に作る必要があると自動判断する。"
    }
  ],

  domain4: [
    {
      q: "Terraformのコアワークフローの正しい順序は？",
      options: ["Plan → Write → Apply", "Write → Plan → Apply", "Apply → Plan → Write", "Init → Write → Plan"],
      answer: 1,
      hint: "Write（コード書く）→ Plan（プレビュー確認）→ Apply（実際に適用）。これがTerraformの基本フロー。"
    },
    {
      q: "terraform planコマンドの目的は？",
      options: ["インフラを実際に変更する", "変更のプレビューを表示するが実際は変更しない", "設定ファイルを検証する", "プロバイダーをインストールする"],
      answer: 1,
      hint: "terraform planは「ドライラン」。+（追加）、-（削除）、~（変更）で何が起こるかプレビュー表示。安全確認に必須。"
    },
    {
      q: "-auto-approveフラグの効果は？",
      options: ["自動的にplanを実行する", "確認プロンプトなしでapplyを実行する", "エラーを無視して続行する", "変更をロールバックする"],
      answer: 1,
      hint: "通常のterraform applyはyes/noの確認を求める。-auto-approveはCI/CDパイプラインで自動実行する際に使用。"
    },
    {
      q: "terraform fmtコマンドの目的は？",
      options: ["ファイルを削除する", "設定ファイルを標準フォーマットに自動整形する", "フォーマットエラーのみを報告する", "新しいファイルテンプレートを生成する"],
      answer: 1,
      hint: "terraform fmtはHCLコードを公式スタイルに整形する。チームで統一した書き方を維持するために使う。"
    },
    {
      q: "terraform validateは何を確認するか？",
      options: ["AWSとの接続を確認する", "設定の構文エラーと内部整合性を確認する", "コストの見積もりをする", "ステートファイルを検証する"],
      answer: 1,
      hint: "terraform validateはクラウドAPIを使わずローカルで設定ファイルの構文と一貫性をチェックする。プロバイダー認証なしで実行可能。"
    },
    {
      q: "terraform destroyコマンドは何をするか？",
      options: ["ステートファイルを削除する", "設定ファイルを削除する", "Terraformが管理する全リソースを削除する", "特定のリソースのみ削除する"],
      answer: 2,
      hint: "terraform destroyは管理する全リソースを削除。確認プロンプトあり。特定リソースのみ削除は-target=オプションを使う。"
    },
    {
      q: "terraform plan -out=plan.tfplanの目的は？",
      options: ["planを画面に大きく表示する", "planをファイルに保存して後でapplyに使用できる", "planの出力をCSVに変換する", "planの実行をスケジュールする"],
      answer: 1,
      hint: "planをファイル保存→terraform apply plan.tfplanで実行。CI/CDで「レビューしたplanを確実に適用」するパターンで使う。"
    }
  ],

  domain5: [
    {
      q: "Terraformモジュールとは何か？",
      options: ["Terraformのプラグイン", "再利用可能なTerraform設定のコレクション（ディレクトリ）", "クラウドのサービス単位", "ステートファイルの分割単位"],
      answer: 1,
      hint: "モジュールは.tfファイルをまとめたディレクトリ。VPCモジュール、EC2モジュールなど共通パターンを再利用可能にする。"
    },
    {
      q: "ルートモジュール（Root Module）とは？",
      options: ["最も重要なモジュール", "terraform applyを実行するカレントディレクトリの設定", "公式の基本モジュール", "最初に作成するモジュール"],
      answer: 1,
      hint: "コマンドを実行するディレクトリの設定がルートモジュール。呼び出す側。呼び出されるのが子モジュール（Child Module）。"
    },
    {
      q: "Terraformレジストリのモジュールソースの形式は？",
      options: ["github.com/user/repo", "namespace/module-name/provider", "registry.terraform.io/module", "module://namespace/name"],
      answer: 1,
      hint: "例: hashicorp/consul/aws。namespace（組織）/ モジュール名 / プロバイダー名。これがTerraform Registryの標準形式。"
    },
    {
      q: "versionを指定してモジュールをピン留めできるのはどの場合？",
      options: ["ローカルパスのモジュール", "GitHubのモジュール", "Terraformレジストリのモジュールのみ", "全てのモジュールソース"],
      answer: 2,
      hint: "version引数が使えるのはTerraform Registry（とTerraform Cloud）のモジュールだけ。GitHubはrefパラメータでタグ指定する。"
    },
    {
      q: "子モジュールの出力値を参照する正しい構文は？",
      options: ["output.module_name.output_name", "module.module_name.output_name", "var.module_name.output_name", "child.module_name.output_name"],
      answer: 1,
      hint: "module.<モジュール名>.<出力名> の形式。例: module.vpc.vpc_id。モジュール内でoutputブロックが必要。"
    },
    {
      q: "モジュールで変数（variable）を使う主な目的は？",
      options: ["モジュールの実行速度を上げる", "モジュールを再利用可能にし、呼び出し元がカスタマイズできる", "モジュールのセキュリティを強化する", "モジュールの依存関係を定義する"],
      answer: 1,
      hint: "variableで入力パラメータを定義することで、同じモジュールを異なる設定（dev/prod等）で使い回せる。"
    }
  ],

  domain6: [
    {
      q: "terraform.tfstateファイルのデフォルト保存場所は？",
      options: ["~/.terraform/ディレクトリ", "カレントディレクトリ（作業ディレクトリ）", "/etc/terraform/", "プロバイダーのクラウドストレージ"],
      answer: 1,
      hint: "デフォルトはコマンドを実行したディレクトリにterraform.tfstateが作られる。これがローカルバックエンド。"
    },
    {
      q: "ステートロック（State Locking）の目的は？",
      options: ["ファイルを暗号化する", "stateファイルへの読み取りを制限する", "複数ユーザーの同時変更を防ぐ", "古いstateファイルを削除する"],
      answer: 2,
      hint: "2人が同時にterraform applyするとstate破損の恐れ。ロックで「先着1人のみ実行」を保証する。DynamoDBがAWSでよく使われる。"
    },
    {
      q: "リモートバックエンドを使う主なメリットは？",
      options: ["実行速度が向上する", "チームでのstate共有とステートロックが可能になる", "設定ファイルが不要になる", "コストが削減される"],
      answer: 1,
      hint: "S3+DynamoDB（AWS）やTerraform Cloudをバックエンドにすることで、チームで安全にstateを共有・管理できる。"
    },
    {
      q: "terraform state listコマンドは何を表示するか？",
      options: ["利用可能なリソースタイプの一覧", "Terraformのstateで管理しているリソースの一覧", "インストール済みプロバイダーの一覧", "定義された変数の一覧"],
      answer: 1,
      hint: "terraform state listはstateに記録されている全リソースを表示。terraform state showで詳細も確認できる。"
    },
    {
      q: "terraform importコマンドの目的は？",
      options: ["他のツールのstateを変換する", "外部で作成された既存リソースをTerraformのstateに取り込む", "設定ファイルをインポートする", "バックアップからstateを復元する"],
      answer: 1,
      hint: "コンソールで手動作成したリソースをterraform管理下に置きたい時に使う。stateに追加するが設定コードは自分で書く必要がある。"
    },
    {
      q: "stateファイルの取り扱いで最も注意すべき点は？",
      options: ["ファイルサイズが大きくなりやすい", "機密情報（パスワード等）を含む可能性があり適切な保護が必要", "バイナリ形式で読めない", "毎日バックアップが必要"],
      answer: 1,
      hint: "stateファイルにはDBパスワード等の機密情報が平文で入ることがある。Gitにコミットせず、暗号化ストレージに保管すること。"
    },
    {
      q: "terraform refreshコマンドは何をするか？",
      options: ["プロバイダープラグインを更新する", "設定ファイルを再読み込みする", "実際のインフラ状態を確認してstateファイルを更新する", "キャッシュをクリアする"],
      answer: 2,
      hint: "terraform refreshは実際のクラウドリソースを確認し、stateをその状態に合わせる。ドリフト検出に使えるが、apply時も自動実行される。"
    }
  ],

  domain7: [
    {
      q: "countメタ引数の目的は？",
      options: ["リソースの数を確認する", "同じリソースを指定した数だけ作成する", "ループ処理のカウンター", "リソースの優先度を設定する"],
      answer: 1,
      hint: "count = 3 とすれば同じリソースが3つ作られる。各インスタンスはcount.indexで区別。ただし要素削除時の挙動に注意。"
    },
    {
      q: "for_eachとcountの主な違いは？",
      options: ["for_eachの方が高速", "for_eachはマップ/セットを使い各インスタンスに識別子がある", "countはマップのみ使用可能", "両者は完全に同等"],
      answer: 1,
      hint: "count：数値でインデックス管理。for_each：マップのキーで管理。中間要素削除時、countはズレるが for_eachは影響なし。"
    },
    {
      q: "HCLの文字列補間（String Interpolation）の正しい構文は？",
      options: ["$(var.variable_name)", "${var.variable_name}", "#{var.variable_name}", "{{var.variable_name}}"],
      answer: 1,
      hint: "HCLでは ${式} の形式。例: \"Hello, ${var.name}!\"。ダブルクォート内でのみ使用可能。"
    },
    {
      q: "depends_onはいつ使用すべきか？",
      options: ["常に全リソースに設定する", "自動検出できない暗黙的な依存関係がある場合のみ", "パフォーマンス最適化のため", "デバッグ目的でのみ"],
      answer: 1,
      hint: "Terraformは属性参照から依存関係を自動検出する。IAMポリシーが伝播する前に参照するリソースなど、自動検出できない場合のみdepends_on使用。"
    },
    {
      q: "lifecycle { create_before_destroy = true }の目的は？",
      options: ["リソースの作成を高速化する", "置き換え時に新リソースを先に作成してダウンタイムを防ぐ", "削除を禁止する", "作成と削除を同時に行う"],
      answer: 1,
      hint: "通常は古いリソース削除→新規作成の順。create_before_destroyは逆順（新規→削除）にしてダウンタイムなしで置き換えを可能にする。"
    },
    {
      q: "Terraformの条件式（三項演算子）の正しい構文は？",
      options: ["if condition then true_val else false_val", "condition ? true_val : false_val", "condition && true_val || false_val", "switch(condition) { true: val }"],
      answer: 1,
      hint: "例: var.env == 'prod' ? 'large' : 'small'。条件が真なら最初の値、偽なら2番目の値。HCL全般で使用可能。"
    },
    {
      q: "dynamicブロックはどんな場合に使用するか？",
      options: ["動的なファイル生成", "ネストされたブロックをリスト/マップから動的に生成する場合", "外部APIから設定を取得する場合", "条件付きリソース作成"],
      answer: 1,
      hint: "例えばセキュリティグループのingress rulesをリストから動的生成する場合。dynamic \"ingress\" { for_each = var.rules ... }のように書く。"
    }
  ],

  domain8: [
    {
      q: "Terraform Cloudの主な利点は？",
      options: ["完全無料で全機能使える", "リモート実行・state共有・チームコラボレーション機能を提供", "ローカルよりも高速実行", "全プロバイダーが自動設定される"],
      answer: 1,
      hint: "Terraform Cloudはstate管理、リモート実行環境、チーム権限管理、実行履歴などを提供するSaaSプラットフォーム。"
    },
    {
      q: "Terraform CloudのWorkspace（ワークスペース）とは？",
      options: ["ファイルの編集画面", "Terraform設定・state・変数・実行履歴を管理する単位", "チームのメンバー管理", "プロバイダーの設定単位"],
      answer: 1,
      hint: "Workspaceはプロジェクト/環境の管理単位。dev/staging/prod用に別々のWorkspaceを作り、それぞれ独立したstateと変数を持てる。"
    },
    {
      q: "Sentinel（センチネル）とは何か？",
      options: ["Terraformのデバッグツール", "HashiCorpのPolicy as Codeフレームワーク", "セキュリティスキャナー", "ログ管理システム"],
      answer: 1,
      hint: "SentinelはTerraform Cloudのポリシー機能。「本番環境では必ずタグ付け必須」などのルールをコードで書いてplanを自動チェックできる。"
    },
    {
      q: "Terraform CloudをバックエンドとしてHCLで設定する方法は？",
      options: ["backend 'cloud' { }ブロック", "cloud { }ブロックまたはbackend 'remote' { }ブロック", "provider 'cloud' { }ブロック", "workspace { cloud = true }の設定"],
      answer: 1,
      hint: "新しい方法はterraform { cloud { organization = 'org' workspaces { name = 'ws' } } }。後方互換でbackend \"remote\"も使える。"
    },
    {
      q: "Terraform Cloudのプライベートレジストリの目的は？",
      options: ["パブリックモジュールのキャッシュ", "組織内でモジュールとプロバイダーをプライベートに共有する", "プロバイダーの認証管理", "コストの最適化"],
      answer: 1,
      hint: "自社独自のモジュールを組織内だけで共有できるプライベートレジストリ。パブリックレジストリと同じ形式で利用できる。"
    },
    {
      q: "Terraform Cloud無料プランで使える機能は？",
      options: ["全機能（ユーザー数制限なし）", "基本的なリモート実行とstate管理（最大5ユーザー）", "Sentinelポリシーも利用可能", "エンタープライズサポート付き"],
      answer: 1,
      hint: "無料プランは最大5ユーザーまで。リモート実行、state管理、基本的なチーム機能が使える。Sentinelなど高度な機能は有料プラン。"
    }
  ]
};
