const DOMAINS = [
  {
    id: 'iac',
    name: 'IaCの王国',
    subtitle: 'Infrastructure as Code',
    enemyName: 'カオスブロブ',
    enemyEmoji: '🟢',
    color: '#4CAF50',
    questions: [
      {
        text: 'IaC（Infrastructure as Code）の主な利点はどれですか？',
        options: ['インフラを手動で管理できる', 'インフラの変更を自動化し、一貫性と再現性を保つことができる', 'インフラのコストを常に削減できる', 'クラウドプロバイダーに依存しなくなる'],
        correct: 1,
        hint: 'IaCは「コードとしてのインフラ」— 自動化と一貫性がキーワードです。',
        explanation: 'IaCの主な利点は自動化・一貫性・再現性・バージョン管理です。'
      },
      {
        text: '「冪等性（Idempotency）」の正しい説明はどれですか？',
        options: ['操作を1回だけ実行できる性質', '同じ操作を何度実行しても同じ結果になる性質', '操作を並列実行できる性質', '操作を取り消すことができる性質'],
        correct: 1,
        hint: '「何度やっても同じ」— これが冪等性のキーポイントです。',
        explanation: 'TerraformはIaCとして冪等性を持ち、同じ設定を何度適用しても同じ結果になります。'
      },
      {
        text: '宣言型（Declarative）アプローチの正しい説明はどれですか？',
        options: ['「どのように行うか」の手順を記述する', '「何を達成したいか（望ましい状態）」を記述する', '順序立てて命令を記述する', 'スクリプトでステップを定義する'],
        correct: 1,
        hint: 'Terraformは「状態」を定義します。「手順」ではありません。',
        explanation: 'Terraformは宣言型アプローチで、「望ましい状態」を記述します。「どのように」はTerraformが考えます。'
      },
      {
        text: 'インフラの「ドリフト（Drift）」とは何ですか？',
        options: ['コードのバグ', 'プロバイダーのバージョン変更', '実際のインフラ状態とコードで定義された状態の乖離', 'ネットワークの遅延'],
        correct: 2,
        hint: '手動変更によって「ずれ」が生じる現象です。',
        explanation: 'ドリフトは実際のインフラとIaCコードの間に差異が生じる現象です。定期的な`terraform plan`で検出できます。'
      },
      {
        text: 'IaCでインフラをバージョン管理する利点はどれですか？',
        options: ['インフラのコストを削減できる', '変更履歴の追跡、ロールバック、チームコラボレーションが可能になる', 'デプロイ速度が常に向上する', 'セキュリティが自動的に向上する'],
        correct: 1,
        hint: 'Gitと同じように考えてみてください。',
        explanation: 'バージョン管理により変更履歴追跡、以前の状態へのロールバック、チームコラボレーションが可能になります。'
      },
      {
        text: 'IaCの「命令型（Imperative）」アプローチの特徴はどれですか？',
        options: ['望ましい状態を記述する', '「何をしたいか」の結果を定義する', '「どのように行うか」の手順を記述する', 'プロバイダーに依存しない'],
        correct: 2,
        hint: 'BashスクリプトやAnsibleの一部がこのアプローチです。',
        explanation: '命令型は「EC2を起動して、VPCを作って、サブネットを設定して...」のように手順を記述します。宣言型はTerraformのスタイルです。'
      }
    ]
  },
  {
    id: 'purpose',
    name: '目的の神殿',
    subtitle: "Terraform's Purpose",
    enemyName: 'コンフューズドゴースト',
    enemyEmoji: '👻',
    color: '#9C27B0',
    questions: [
      {
        text: 'TerraformはどのタイプのIaCツールですか？',
        options: ['構成管理ツール（Configuration Management）', 'インフラプロビジョニングツール', 'コンテナオーケストレーションツール', 'CI/CDツール'],
        correct: 1,
        hint: 'AnsibleやChefは「設定管理」、Terraformは「プロビジョニング」。',
        explanation: 'Terraformはインフラプロビジョニングツールです。リソースの作成・管理に特化しています。'
      },
      {
        text: 'TerraformがAnsibleと異なる主な点はどれですか？',
        options: ['Terraformはエージェントが必要', 'TerraformはインフラのプロビジョニングにフォーカスしAnsibleはソフトウェア設定にフォーカス', 'TerraformはAWSのみサポート', 'TerraformはLinuxのみサポート'],
        correct: 1,
        hint: 'どちらも使えますが、得意領域が異なります。',
        explanation: 'Terraformはインフラのプロビジョニングに、AnsibleはOSレベルの設定管理に特化しています。組み合わせて使うことも多いです。'
      },
      {
        text: 'Terraformの「プロバイダー非依存（Provider Agnostic）」とはどういう意味ですか？',
        options: ['プロバイダーなしで動作する', 'AWS・Azure・GCPなど複数のクラウドプロバイダーで同じツールを使用できる', 'プロバイダーを選択できない', '全てのプロバイダーサービスが無料になる'],
        correct: 1,
        hint: '「複数のクラウドを1つのツールで」がポイントです。',
        explanation: 'Terraformはマルチクラウド対応で、AWS・Azure・GCP・その他多くのプロバイダーで同一の構文とワークフローを使用できます。'
      },
      {
        text: 'Terraformのstateファイルの主な目的は何ですか？',
        options: ['コードのバックアップ', '実際のインフラとTerraformの設定をマッピングし差分を検出する', 'プロバイダーの認証情報を保存する', 'ログファイルを管理する'],
        correct: 1,
        hint: 'Terraformは「現在の状態」を記憶する必要があります。',
        explanation: 'stateファイルはTerraformが管理するリソースの現在の状態を追跡し、実際のインフラとの差分（ドリフト）を検出するために使用されます。'
      },
      {
        text: 'Terraformのライセンス（2023年8月以降）は何ですか？',
        options: ['Apache 2.0', 'MIT License', 'Business Source License (BSL)', 'GNU GPL v3'],
        correct: 2,
        hint: 'OpenTofuが誕生したきっかけとなったライセンス変更です。',
        explanation: '2023年8月以降、TerraformはHashiCorp Business Source License (BSL) v1.1でライセンスされています。これを受けてOpenTofuが誕生しました。'
      },
      {
        text: 'Terraformでマルチクラウド環境を管理する主なメリットは何ですか？',
        options: ['単一のツールと構文で複数クラウドのリソースを管理できる', '全てのクラウドサービスが無料になる', 'クラウドプロバイダーのAPI制限がなくなる', 'インフラのパフォーマンスが向上する'],
        correct: 0,
        hint: '1つを覚えれば、複数で使える。',
        explanation: '単一のTerraformワークフローでAWS・Azure・GCPなどを管理できるため、学習コストと運用コストを削減できます。'
      }
    ]
  },
  {
    id: 'basics',
    name: '基礎の迷宮',
    subtitle: 'Terraform Basics',
    enemyName: 'プロバイダーオーク',
    enemyEmoji: '🧌',
    color: '#2196F3',
    questions: [
      {
        text: '`terraform init` コマンドは何をしますか？',
        options: ['インフラを作成する', '設定ファイルを検証する', '作業ディレクトリを初期化しプロバイダープラグインをダウンロードする', 'stateファイルを削除する'],
        correct: 2,
        hint: 'Terraformを始める最初のコマンドです。',
        explanation: '`terraform init`は作業ディレクトリを初期化し、必要なプロバイダープラグインをダウンロードし、バックエンドを設定します。最初に実行するコマンドです。'
      },
      {
        text: 'Terraformの「プロバイダー（Provider）」とは何ですか？',
        options: ['インフラリソース自体', 'AWS・Azure・GCPなどのAPIと対話するためのプラグイン', 'Terraformの設定ファイル', 'stateファイルのバックエンド'],
        correct: 1,
        hint: 'APIとTerraformをつなぐ「翻訳者」のようなものです。',
        explanation: 'プロバイダーはAWS・Azure・GCPなどのサービスのAPIと対話するためのプラグインです。リソースの作成・更新・削除を担当します。'
      },
      {
        text: '`resource`ブロックと`data`ブロックの違いは何ですか？',
        options: ['違いはない', '`resource`は新しいリソースを作成し`data`は既存リソースを参照する', '`data`は新しいリソースを作成し`resource`は既存リソースを参照する', '`resource`はAWS専用、`data`はAzure専用'],
        correct: 1,
        hint: '`data`は「読み取り専用」とイメージしましょう。',
        explanation: '`resource`はTerraformが管理する新しいリソースを作成します。`data`はTerraformが管理していない既存のリソースを参照（読み取り）するために使用します。'
      },
      {
        text: '`terraform.tfvars` ファイルの目的は何ですか？',
        options: ['プロバイダーの設定を保存する', '変数の型を定義する', '変数の値を設定する', 'stateファイルを設定する'],
        correct: 2,
        hint: '`variables.tf`が「変数の定義」、`terraform.tfvars`が「変数の値」です。',
        explanation: '`terraform.tfvars`ファイルは変数の実際の値を設定するために使用します。このファイルは`terraform apply`時に自動的に読み込まれます。'
      },
      {
        text: 'Terraformの`output`ブロックの目的は何ですか？',
        options: ['ログを記録する', 'エラーを表示する', 'リソースの値を外部に公開し他モジュールやユーザーが使用できるようにする', 'リソースを削除する'],
        correct: 2,
        hint: '`output`はモジュールの「戻り値」のようなものです。',
        explanation: '`output`ブロックはリソースの属性値（IPアドレス、IDなど）を公開します。モジュール間のデータ共有やユーザーへの情報提供に使用します。'
      },
      {
        text: '`locals`ブロックの用途は何ですか？',
        options: ['ローカルファイルを作成する', '設定内で再利用できる名前付きの値（ローカル値）を定義する', '変数を外部に公開する', 'プロバイダーを設定する'],
        correct: 1,
        hint: 'DRY原則（Don\'t Repeat Yourself）のために使います。',
        explanation: '`locals`ブロックは設定内で繰り返し使用される値を一箇所で定義します。DRY原則に従ったコードを書くのに役立ちます。'
      },
      {
        text: 'プロバイダーのバージョン制約を設定する正しい場所はどこですか？',
        options: ['`provider`ブロック内の`version`引数', '`terraform`ブロック内の`required_providers`', '`variable`ブロック内', '`.terraform.lock.hcl`ファイルを手動編集する'],
        correct: 1,
        hint: '`.terraform.lock.hcl`は自動生成されます。手動設定は`required_providers`です。',
        explanation: 'プロバイダーのバージョン制約は`terraform`ブロック内の`required_providers`で設定します。`.terraform.lock.hcl`はinit時に自動生成されます。'
      },
      {
        text: 'Terraformがリソース間の依存関係を自動的に検出する仕組みは何ですか？',
        options: ['手動で`depends_on`を必ず設定する', 'リソース属性の参照による暗黙的な依存関係', 'アルファベット順に処理する', 'ファイルの記述順序で処理する'],
        correct: 1,
        hint: '`aws_vpc.main.id`のような参照が依存関係を示します。',
        explanation: 'Terraformはリソース属性の参照（例：`aws_vpc.main.id`）から暗黙的な依存関係を検出し、正しい順序でリソースを作成します。'
      }
    ]
  },
  {
    id: 'workflow',
    name: 'ワークフローの砦',
    subtitle: 'Core Terraform Workflow',
    enemyName: 'エラーゴブリン',
    enemyEmoji: '👺',
    color: '#FF5722',
    questions: [
      {
        text: 'Terraformのコアワークフローの正しい順序はどれですか？',
        options: ['Plan → Write → Apply', 'Write → Apply → Plan', 'Write → Plan → Apply', 'Init → Apply → Plan'],
        correct: 2,
        hint: '書いて、確認して、適用する。この順番です。',
        explanation: 'Terraformのコアワークフローは Write（設定を書く）→ Plan（変更をプレビュー）→ Apply（変更を適用）です。'
      },
      {
        text: '`terraform plan` コマンドは何をしますか？',
        options: ['インフラを実際に変更する', '変更のプレビューを表示し何が作成・変更・削除されるかを示す', 'stateファイルをリフレッシュする', 'プロバイダーをアップデートする'],
        correct: 1,
        hint: '`plan`は「予告編」です。実際の変更は行いません。',
        explanation: '`terraform plan`は実際の変更を行わず、Terraformが実行する変更のプレビューを表示します。レビューのために使用します。'
      },
      {
        text: '`terraform apply -auto-approve` は何をしますか？',
        options: ['自動的にstateをバックアップする', '確認プロンプト（yes/no）をスキップしてapplyを実行する', '自動的にplanを実行する', '自動的にフォーマットを修正する'],
        correct: 1,
        hint: 'CI/CD環境でよく使います。ただし注意が必要！',
        explanation: '`-auto-approve`フラグは通常の確認プロンプトをスキップします。CI/CDパイプラインでよく使用されますが、本番環境では慎重に。'
      },
      {
        text: '`terraform fmt` コマンドの目的は何ですか？',
        options: ['設定を検証する', 'Terraform設定ファイルを標準フォーマットに整形する', 'stateをフォーマットする', 'planの結果を保存する'],
        correct: 1,
        hint: '`fmt` = format（フォーマット）の略です。',
        explanation: '`terraform fmt`はTerraformの推奨スタイルに従って設定ファイルを自動フォーマットします。チームでの一貫性維持に役立ちます。'
      },
      {
        text: '`terraform validate` コマンドは何を確認しますか？',
        options: ['AWSアカウントの認証情報', '設定の構文エラーと内部整合性', 'stateファイルの整合性', 'プロバイダーのバージョン'],
        correct: 1,
        hint: '`validate`はAPIを呼ばずにローカルで検証します。',
        explanation: '`terraform validate`は設定ファイルの構文エラーや内部整合性（変数の参照、リソースタイプなど）を確認します。実際のAPIは呼び出しません。'
      },
      {
        text: '`terraform destroy` コマンドは何をしますか？',
        options: ['stateファイルを削除する', 'Terraform設定ファイルを削除する', 'Terraformが管理する全てのリソースを削除する', 'プロバイダープラグインを削除する'],
        correct: 2,
        hint: '`terraform apply -destroy`と同等のコマンドです。',
        explanation: '`terraform destroy`はTerraformが管理する全てのインフラリソースを削除します。`terraform apply -destroy`と同等です。'
      },
      {
        text: '`terraform plan -out=plan.tfplan` の目的は何ですか？',
        options: ['planの実行ログを保存する', 'planの結果をファイルに保存し後でそのapplyを実行できるようにする', 'planをキャンセルする', 'planをJSONに変換する'],
        correct: 1,
        hint: 'CI/CDパイプラインのベストプラクティスです。',
        explanation: 'planをファイルに保存することで、`terraform apply plan.tfplan`で確認済みの変更のみを安全に適用できます。'
      }
    ]
  },
  {
    id: 'modules',
    name: 'モジュールの山',
    subtitle: 'Terraform Modules',
    enemyName: 'ネストサーペント',
    enemyEmoji: '🐍',
    color: '#FF9800',
    questions: [
      {
        text: 'Terraformモジュールとは何ですか？',
        options: ['Terraform CLIのプラグイン', '関連するTerraform設定ファイルのコレクション（再利用可能なコードの単位）', 'プロバイダーの別名', 'stateファイルの一部'],
        correct: 1,
        hint: '「関数」のようなもの — 一度書いて何度でも使えます。',
        explanation: 'モジュールは関連するTerraform設定をまとめた再利用可能なコードの単位です。一度定義したインフラパターンを複数回利用できます。'
      },
      {
        text: 'ルートモジュール（Root Module）とは何ですか？',
        options: ['Terraformの公式モジュール', '最初に作成されたモジュール', '`terraform apply`を実行するディレクトリの設定', 'スーパーユーザー権限が必要なモジュール'],
        correct: 2,
        hint: 'カレントディレクトリの設定ファイルがルートモジュールです。',
        explanation: 'ルートモジュールは`terraform apply`を実行するディレクトリに含まれる設定ファイルです。全てのTerraform設定は少なくとも1つのルートモジュールを持ちます。'
      },
      {
        text: 'Terraformパブリックレジストリのモジュールを参照する正しいソース形式はどれですか？',
        options: ['`github.com/org/module`', '`./modules/vpc`', '`hashicorp/consul/aws`', '`https://registry.terraform.io/modules/vpc`'],
        correct: 2,
        hint: '形式は `<名前空間>/<モジュール名>/<プロバイダー>` です。',
        explanation: 'Terraformパブリックレジストリのモジュールは`<namespace>/<module>/<provider>`の形式で参照します（例：`hashicorp/consul/aws`）。'
      },
      {
        text: 'モジュールに`version`引数を設定できるのはどのソースの場合ですか？',
        options: ['ローカルパス（./modules/vpc）のモジュール', 'GitHubのモジュール', 'Terraformパブリック/プライベートレジストリのモジュール', '全てのモジュール'],
        correct: 2,
        hint: 'ローカルやGitにはバージョンタグの概念がありません（Gitにはタグがありますがversionの書き方が異なります）。',
        explanation: 'バージョン制約はTerraformレジストリ（registry.terraform.io）から取得するモジュールにのみ`version`引数で適用できます。'
      },
      {
        text: '子モジュールの出力値を親モジュールで参照する構文はどれですか？',
        options: ['`var.module_name.output_name`', '`module.module_name.output_name`', '`output.module_name.output_name`', '`child.module_name.output_name`'],
        correct: 1,
        hint: '`module.` プレフィックスを使います。',
        explanation: '子モジュールの出力値は`module.<モジュール名>.<出力名>`の形式で参照します（例：`module.vpc.subnet_id`）。'
      },
      {
        text: 'モジュールで入力変数（Input Variables）を使用する主な目的は何ですか？',
        options: ['モジュールを削除するため', 'モジュールを再利用可能にし異なる環境でカスタマイズできるようにするため', 'モジュールのバージョンを固定するため', 'モジュールのstateを分離するため'],
        correct: 1,
        hint: 'dev環境とprod環境で同じモジュールを違うパラメーターで使えます。',
        explanation: '入力変数を使うことで、同じモジュールを異なるパラメーター（リージョン・環境名・インスタンスサイズなど）で再利用できます。'
      }
    ]
  },
  {
    id: 'state',
    name: 'ステートの沼',
    subtitle: 'Terraform State',
    enemyName: 'ロックゴーレム',
    enemyEmoji: '🔐',
    color: '#607D8B',
    questions: [
      {
        text: 'Terraformのstateファイルはデフォルトでどこに保存されますか？',
        options: ['S3バケット', 'Terraform Cloud', 'カレントディレクトリの`terraform.tfstate`', 'ホームディレクトリの`.terraform/state`'],
        correct: 2,
        hint: 'デフォルトはローカル — チームでは共有できません。',
        explanation: 'デフォルトではstateはローカルのカレントディレクトリにある`terraform.tfstate`ファイルに保存されます（ローカルバックエンド）。'
      },
      {
        text: '「ステートロック（State Locking）」の目的は何ですか？',
        options: ['stateファイルを暗号化する', '複数のユーザーまたはプロセスが同時にstateを変更することを防ぐ', 'stateファイルをバックアップする', 'stateファイルのサイズを制限する'],
        correct: 1,
        hint: '同時編集によるデータ破損を防ぎます。',
        explanation: 'ステートロックは複数のユーザーやプロセスが同時にstateを変更しようとするのを防ぎ、競合状態によるデータ破損を防止します。'
      },
      {
        text: 'リモートバックエンド（Remote Backend）を使用する主なメリットは何ですか？',
        options: ['パフォーマンスの向上', 'チームでのstate共有とステートロックの実現', 'プロバイダーの速度向上', 'ファイルの圧縮'],
        correct: 1,
        hint: 'チームで安全に共同作業するために必要です。',
        explanation: 'リモートバックエンド（S3+DynamoDB、Terraform Cloudなど）を使うことで、チーム間でstateを共有し、同時変更を防ぐステートロックを実現できます。'
      },
      {
        text: '`terraform state list` コマンドは何を表示しますか？',
        options: ['Terraformのバージョン一覧', 'プロバイダーの一覧', 'stateで管理されているリソースの一覧', 'モジュールの一覧'],
        correct: 2,
        hint: 'stateの中身を確認するコマンドです。',
        explanation: '`terraform state list`は現在のstateで管理されている全リソースのアドレス一覧を表示します。'
      },
      {
        text: '`terraform import` コマンドの目的は何ですか？',
        options: ['他のプロバイダーの設定を変換する', 'Terraformの外部で作成された既存リソースをstateに取り込む', 'モジュールをインポートする', 'stateをバックアップする'],
        correct: 1,
        hint: '手動で作成したリソースをTerraform管理下に置くコマンドです。',
        explanation: '`terraform import`はTerraformの外部で手動作成されたリソースを既存のTerraform設定にインポートし、stateで管理できるようにします。'
      },
      {
        text: 'stateファイルに関する重要な注意事項はどれですか？',
        options: ['stateファイルはGitにコミットすべき', 'stateファイルには機密情報が含まれる可能性があるため適切に保護する必要がある', 'stateファイルは手動で編集しても安全', 'stateファイルは自動的に暗号化される'],
        correct: 1,
        hint: 'パスワードやキーが平文で含まれることがあります！',
        explanation: 'stateファイルはパスワード・APIキーなどの機密情報を平文で含む可能性があります。Gitにコミットせず、暗号化されたリモートバックエンドに保存しましょう。'
      },
      {
        text: '`terraform state show <resource>` コマンドは何をしますか？',
        options: ['リソースを削除する', '指定したリソースの全属性をstateから表示する', 'リソースを再作成する', 'リソースをインポートする'],
        correct: 1,
        hint: '特定リソースの詳細情報をstateから読み取ります。',
        explanation: '`terraform state show`は指定したリソースの全属性（ID、タグ、設定値など）をstateから詳細表示します。デバッグに役立ちます。'
      }
    ]
  },
  {
    id: 'hcl',
    name: 'HCLの高地',
    subtitle: 'HCL Configuration',
    enemyName: 'シンタックスウィッチ',
    enemyEmoji: '🧙',
    color: '#00BCD4',
    questions: [
      {
        text: 'Terraformで`count`メタ引数を使用する目的は何ですか？',
        options: ['リソースの数をカウントする', '同じリソースを指定した数だけ作成する', 'リソースを削除する', 'リソースのサイズを設定する'],
        correct: 1,
        hint: '`count = 3`で3つのEC2インスタンスを作れます。',
        explanation: '`count`メタ引数を使用すると、同じリソースブロックから複数のインスタンスを作成できます。`count.index`で各インスタンスを区別できます。'
      },
      {
        text: '`for_each`と`count`の主な違いは何ですか？',
        options: ['違いはない', '`for_each`はマップやセットを使い各要素に対してリソースを作成しより細かい制御が可能', '`for_each`は数値のみ受け付ける', '`count`はマップを使用する'],
        correct: 1,
        hint: '`for_each`は削除してもインデックスがずれません。',
        explanation: '`for_each`はマップやセットの各要素に対してリソースを作成します。中間のアイテムを削除してもインデックスが変わらず、`count`より安全です。'
      },
      {
        text: 'Terraformの文字列補間（String Interpolation）の正しい構文はどれですか？',
        options: ['`$(variable_name)`', '`{variable_name}`', '`${var.variable_name}`', '`%{variable_name}%`'],
        correct: 2,
        hint: '`${ }` でくくります。',
        explanation: 'HCLでの文字列補間は`${...}`構文を使用します。例：`"Hello, ${var.name}!"`'
      },
      {
        text: '`depends_on`メタ引数はいつ使用すべきですか？',
        options: ['常に依存関係を定義するために使用する', 'Terraformが自動検出できない暗黙的な依存関係がある場合にのみ使用する', 'リソースの作成順序を最適化するために使用する', 'プロバイダー間の依存関係を定義するために使用する'],
        correct: 1,
        hint: '過剰使用は並列処理を妨げます。必要な時だけ使いましょう。',
        explanation: '`depends_on`はTerraformが属性参照から自動検出できない依存関係（例：IAMポリシーの伝播）がある場合にのみ使用します。'
      },
      {
        text: '`lifecycle`ブロックの`create_before_destroy`設定の目的は何ですか？',
        options: ['リソースを作成する前にバックアップする', '置き換えが必要な場合に古いリソースを削除する前に新しいリソースを作成する', 'リソースを削除してから再作成する（デフォルト動作）', 'リソースの作成を防ぐ'],
        correct: 1,
        hint: 'ダウンタイムを防ぐためのライフサイクル設定です。',
        explanation: '`create_before_destroy = true`を設定すると、リソース置き換え時に先に新しいリソースを作成してから古いリソースを削除します。'
      },
      {
        text: 'Terraformの条件式（Conditional Expression）の正しい構文はどれですか？',
        options: ['`if condition then true_val else false_val`', '`condition ? true_val : false_val`', '`when(condition, true_val, false_val)`', '`switch(condition)`'],
        correct: 1,
        hint: 'プログラミングの三項演算子と同じ形式です。',
        explanation: 'TerraformはC言語スタイルの三項演算子`condition ? true_val : false_val`を使用します。例：`var.env == "prod" ? "large" : "small"`'
      },
      {
        text: '`dynamic`ブロックはいつ使用しますか？',
        options: ['リソースを動的に作成するとき', 'リストやマップに基づいてネストされたブロックを繰り返し生成するとき', 'プロバイダーを動的に選択するとき', '変数を動的に定義するとき'],
        correct: 1,
        hint: 'セキュリティグループのingressルールをリストから生成する場合などに使います。',
        explanation: '`dynamic`ブロックはリソース内のネストされたブロック（セキュリティグループのingressルールなど）をリストやマップから動的に生成するために使用します。'
      }
    ]
  },
  {
    id: 'cloud',
    name: 'クラウドの城 ★',
    subtitle: 'Terraform Cloud',
    enemyName: 'クラウドエンペラー',
    enemyEmoji: '👑',
    color: '#E91E63',
    isFinalBoss: true,
    questions: [
      {
        text: 'Terraform Cloudの主な機能はどれですか？',
        options: ['ローカルで実行できるようになる', 'リモート実行・state共有・チームコラボレーション機能を提供する', 'Terraformを無料で使用できる', 'プロバイダーが不要になる'],
        correct: 1,
        hint: 'クラウドで動かしてチームで使う — これがTerraform Cloudです。',
        explanation: 'Terraform Cloudはリモートでのplan/apply実行、共有stateの管理、チームのアクセス制御、実行履歴、Sentinelポリシーなどの機能を提供します。'
      },
      {
        text: 'Terraform CloudのWorkspaceとは何ですか？',
        options: ['コードエディタの作業スペース', 'Terraformの設定・state・変数・実行履歴を管理する論理的な単位', 'チームメンバーのグループ', 'プロバイダーの設定'],
        correct: 1,
        hint: 'dev・staging・prodそれぞれにWorkspaceを作るのが一般的です。',
        explanation: 'Terraform CloudのWorkspaceは、Terraformの設定・state・変数・実行履歴を管理する論理的な単位です。'
      },
      {
        text: 'HashiCorpのSentinelとは何ですか？',
        options: ['Terraformのオープンソース版', 'HashiCorpのPolicy as Code（ポリシーアズコード）フレームワーク', 'stateの暗号化ツール', 'プロバイダーの認証方法'],
        correct: 1,
        hint: '「コードとしてのポリシー」— コンプライアンスを自動化します。',
        explanation: 'SentinelはHashiCorpのPolicy as Codeフレームワークです。Terraform Cloudと統合して、コンプライアンス・セキュリティポリシーの自動適用を実現します。'
      },
      {
        text: 'Terraform Cloudをバックエンドとして使用するための設定はどれですか？',
        options: ['`backend "s3"`を設定する', '`backend "remote"`または`cloud`ブロックを設定する', '設定は不要', '`backend "local"`を設定する'],
        correct: 1,
        hint: '`cloud`ブロックが新しい推奨方法です。',
        explanation: 'Terraform Cloudをバックエンドとして使用するには、`backend "remote"`（旧来）または`cloud`ブロック（推奨）を設定します。'
      },
      {
        text: 'Terraform Cloudの「プライベートレジストリ」の目的は何ですか？',
        options: ['機密情報を保存する', '組織内でモジュールやプロバイダーをプライベートに共有・管理する', 'stateファイルのバックアップ', 'チームメンバーの管理'],
        correct: 1,
        hint: '社内専用のTerraformモジュールを共有できます。',
        explanation: 'Terraform Cloudのプライベートレジストリは、組織内でモジュールやプロバイダーをプライベートに共有・管理するためのリポジトリです。'
      },
      {
        text: 'Terraform Cloudでリモート実行（Remote Execution）を使用する利点はどれですか？',
        options: ['ローカルマシンのCPUを節約できる', '一貫した実行環境・アクセス制御・実行履歴の監査が可能になる', 'Terraformが高速になる', 'プロバイダーが不要になる'],
        correct: 1,
        hint: '「誰が・いつ・何を変更したか」が追跡できます。',
        explanation: 'リモート実行により、一貫した実行環境の保証、適切なアクセス制御、実行履歴の監査ログが可能になります。チームでの安全な運用に不可欠です。'
      }
    ]
  }
];
