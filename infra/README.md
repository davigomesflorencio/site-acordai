# Deploy na AWS (S3 + CloudFront + GitHub Actions)

Esta pasta contém o template CloudFormation (`infra/static-site.yaml`) que provisiona toda a infraestrutura estática do **Acordaí** na AWS com custo praticamente zero (coberto pelo Always Free do CloudFront):

- **Amazon S3 (privado)**: bloqueio de acesso público total, criptografia AES-256, versionamento e expiração automática de versões antigas após 30 dias.
- **Amazon CloudFront + OAC**: entrega global com HTTPS gratuito (`https://<id>.cloudfront.net`), HTTP/2 e HTTP/3, cabeçalhos de segurança (`SecurityHeadersPolicy`) e **CloudFront Function** para rotas limpas (`/privacy-policy` e fallback SPA).
- **IAM OIDC para GitHub Actions**: autenticação sem chaves estáticas (`AWS_ACCESS_KEY_ID`/`AWS_SECRET_ACCESS_KEY`), restrita à branch `main` de `davigomesflorencio/site-acordai`.

---

## 1. Verificar se a conta já tem o OIDC Provider do GitHub

Cada conta AWS permite apenas **um** OIDC Provider para `token.actions.githubusercontent.com`. Antes de criar a stack, verifique:

```bash
aws iam list-open-id-connect-providers
```

- Se **não** aparecer `token.actions.githubusercontent.com`, use `CreateGitHubOidcProvider=true` (padrão).
- Se **já** aparecer, passe `CreateGitHubOidcProvider=false` no comando abaixo.

---

## 2. Provisionar a infraestrutura (uma única vez)

```bash
aws cloudformation deploy \
  --stack-name site-acordai \
  --region us-east-1 \
  --template-file infra/static-site.yaml \
  --capabilities CAPABILITY_NAMED_IAM \
  --parameter-overrides \
    GitHubRepo=davigomesflorencio/site-acordai \
    GitHubBranch=main \
    CreateGitHubOidcProvider=true
```

Ao finalizar, consulte os outputs da stack:

```bash
aws cloudformation describe-stacks \
  --stack-name site-acordai \
  --region us-east-1 \
  --query "Stacks[0].Outputs" \
  --output table
```

---

## 3. Configurar as variáveis no GitHub

No repositório GitHub, acesse **Settings → Secrets and variables → Actions → Variables** e crie as variáveis com os valores retornados pela stack:

| Variável | Valor (Output da Stack) |
|---|---|
| `AWS_DEPLOY_ROLE_ARN` | `GitHubDeployRoleArn` |
| `AWS_S3_BUCKET` | `BucketName` |
| `AWS_CLOUDFRONT_DISTRIBUTION_ID` | `CloudFrontDistributionId` |
| `AWS_REGION` *(opcional)* | `us-east-1` |

A partir daí, todo push na branch `main` (ou execução manual em **Actions → Deploy to AWS → Run workflow**) executa `lint`, `test`, `build`, `check`, sincroniza o `dist/` no S3 e invalida o cache do CloudFront automaticamente.

---

## 4. (Recomendado) Criar alerta de orçamento de US$ 1,00

Para evitar qualquer surpresa na fatura, configure um alerta mensal de US$ 1,00 no AWS Budgets (substitua o e-mail e o ID da conta):

```bash
ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)

aws budgets create-budget \
  --region us-east-1 \
  --account-id "$ACCOUNT_ID" \
  --budget '{
    "BudgetName": "site-acordai-monthly-1usd",
    "BudgetLimit": {"Amount": "1", "Unit": "USD"},
    "TimeUnit": "MONTHLY",
    "BudgetType": "COST"
  }' \
  --notifications-with-subscribers '[
    {
      "Notification": {
        "NotificationType": "FORECASTED",
        "ComparisonOperator": "GREATER_THAN",
        "Threshold": 80,
        "ThresholdType": "PERCENTAGE"
      },
      "Subscribers": [
        {"SubscriptionType": "EMAIL", "Address": "seu-email@exemplo.com"}
      ]
    }
  ]'
```
