# Azan Latif’s portfolio

Next.js App Router with a contact inbox in Amazon DynamoDB. This version lives on the aws-portfolio branch. The public site never lists messages. Check the table in the AWS console to read submissions. No email is sent.

## Run locally

Use Node.js 22 and run `npm ci`, then `PREVIEW_STORE=local npm run dev`. Open http://localhost:3000. Preview messages go to .preview/messages.jsonl. Use fictitious details and delete this private file after testing. Leave PREVIEW_STORE unset on AWS.

## Deploy on AWS Amplify Hosting

1. Download this branch and unzip it. In your AWS account, choose a region with Amplify Hosting and DynamoDB. Review costs for builds, hosting, requests, storage and logs.
2. In CloudFormation choose Create stack → With new resources → Upload a template file. Select infrastructure.yaml, name the stack azan-inbox, review the generated role, acknowledge IAM resource creation and submit. Wait for CREATE_COMPLETE.
3. Open Outputs. Save TableName, TableRegion and ComputeRoleArn. The role can only put items into this table.
4. In the same region open [Amplify Hosting](https://console.aws.amazon.com/amplify/home). Choose Create new app → GitHub. Authorize the AWS Amplify GitHub app for azanlatif/my-portfolio. Select aws-portfolio. Keep the app root at the repository root and use the included amplify.yml for Next.js SSR.
5. In Advanced settings add CONTACT_TABLE with the TableName value and TABLE_REGION with the TableRegion value. Save and deploy. The build copies only these nonsecret settings into .env.production. Never put private credentials into the repository. If prompted for a deployment service role, use Amplify’s regular service role separately.
6. In App settings → IAM roles → Compute role → Edit, select the role named at the end of ComputeRoleArn and save. [AWS compute role instructions](https://docs.aws.amazon.com/amplify/hosting/userguide/amplify-SSR-compute-role.html).
7. Visit the domain shown for the branch. Submit a test message and verify its email and createdAt under DynamoDB → Explore table items → your table → Scan. For a 503 check the region, table name, compute role and server logs. Redeploy after changing build variables.

Before promoting the site, configure rate limits for POST /api/contact, a cost alert and a retention policy for contact data. To retire the site, delete the Hosting app and CloudFormation stack. The table is retained to protect messages and may continue to incur charges. Delete it separately once the data is no longer needed.
