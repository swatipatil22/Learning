# AWS IAM (Identity and Access Management)

IAM is the service that **controls who can do what** in your AWS account. It answers:

- **Who** is acting (a person, an application, another AWS service, or an external identity).
- **What** they are allowed to do (call specific APIs, on specific resources, under optional conditions).

Nothing in AWS should use the **root account** for day-to-day work. Production systems use **IAM users** (sparingly), **IAM groups**, and especially **IAM roles** with **JSON policies** attached.

---

## Core concepts

| Concept | Role in a live project |
|--------|-------------------------|
| **Principal** | The actor: IAM user, assumed role, federated user, or AWS service acting on your behalf. |
| **Identity** | User, group, or role that can be **authenticated** and then **authorized**. |
| **Policy** | JSON document listing **Effect** (Allow/Deny), **Action** (e.g. `s3:GetObject`), **Resource** (ARN), optional **Condition** (IP, MFA, tags, time). |
| **User** | Long-lived password/access keys for *humans*. Prefer SSO + roles; avoid access keys where possible. |
| **Group** | Collection of users; attach policies to the group so permissions stay consistent. |
| **Role** | **Temporary** credentials (STS). Used by EC2, Lambda, EKS pods, CI/CD, and cross-account access. **Default pattern for applications.** |

**Least privilege:** grant only the actions and resources needed, often scoped with **resource tags** or **prefixes** (for example, one S3 bucket prefix per environment).

---

## Policy types

- **Identity-based policy** — attached to a user, group, or role: defines what *that principal* may call.
- **Resource-based policy** — on the resource (S3 bucket policy, KMS key policy, Lambda resource policy): defines *which principals* may use that resource.

**Effective access** combines all applicable allows, minus explicit **Deny** rules (**Deny always wins**).

---

## Examples for live projects

### 1. Application on EC2 reading a private S3 bucket

1. Create an IAM role, e.g. `prod-api-ec2-role`.
2. Attach a policy allowing `s3:GetObject` and `s3:PutObject` only on  
   `arn:aws:s3:::my-app-uploads/*` (not `*` on all buckets).
3. Attach an **instance profile** (that role) to the EC2 instance.
4. The application uses the **instance metadata** / SDK default credential chain — **no access keys** in code or on disk.

This is the standard pattern for long-running compute that calls AWS APIs.

---

### 2. Lambda writing logs and calling DynamoDB

Use the function **execution role** with:

- CloudWatch Logs: `logs:CreateLogGroup`, `CreateLogStream`, `PutLogEvents` scoped to the function’s log groups.
- DynamoDB: `dynamodb:GetItem`, `PutItem`, `Query` only on  
  `arn:aws:dynamodb:region:account:table/Orders`.

Lambda assumes the role automatically; **no static keys**.

---

### 3. CI/CD (GitHub Actions, GitLab, etc.)

- Prefer **OIDC federation**: the CI provider’s OIDC identity → an **IAM role** in your account (trust policy restricted to your org/repo/branch).
- Role policy examples: `ecr:PutImage`, `ecs:UpdateService`, or CloudFormation actions scoped to **specific stacks** or ARNs.
- Avoid long-lived **IAM user access keys** in CI secrets; they leak and are hard to rotate.

---

### 4. Human developers (day-to-day)

- **AWS IAM Identity Center** (SSO): users sign in through your IdP (Google, Okta, Azure AD), receive short-lived credentials and **permission sets** (e.g. `DeveloperReadOnly`, `PowerUserNonProd`).
- **Break-glass admin:** small group, MFA required, rarely used.

---

### 5. Cross-account (shared platform or vendor)

- Example: Account **A** runs a pipeline; Account **B** owns the S3 bucket.
- A **role in B** is trusted by Account **A** (or a specific role in A); the role policy allows `s3:PutObject` to one prefix.
- Workloads in A call **STS AssumeRole** — auditable, revocable, no shared password.

---

### 6. EKS / Kubernetes workloads

- **IAM Roles for Service Accounts (IRSA):** a Kubernetes `ServiceAccount` maps to an IAM role; only pods using that SA receive permissions such as `sqs:ReceiveMessage` on one queue.
- Avoid a single large **node instance role** that can do everything unless you accept that blast radius.

---

### 7. Auditing and guardrails (mature organizations)

- **AWS Organizations** with **Service Control Policies (SCPs)** — e.g. “no one in this OU may disable CloudTrail” or “deny all outside `eu-west-1`.”
- **Permission boundaries** on IAM users/roles so permissions cannot grow past a defined ceiling even if someone attaches broad managed policies by mistake.

---

## Production rules of thumb

1. **Root account:** enable MFA; do not use for daily work; **no access keys**.
2. **Applications and automation:** **IAM roles** + **scoped policies**; avoid IAM users with keys.
3. **People:** SSO + permission sets; MFA for sensitive roles.
4. **Policies:** prefer explicit **resources** and **conditions**; avoid `Action: "*"` and `Resource: "*"` except rare break-glass.
5. **Hygiene:** rotate or remove unused keys; use **CloudTrail** and **IAM Access Analyzer** to find overly broad access.

---

## Next step

If you describe a concrete stack (for example, “Node on ECS + RDS + S3”), you can add a follow-up doc with an IAM role split (application runtime vs deployment vs read-only observability) and example policy snippets tailored to that stack.
