# AWS for Java developers — deck plan (2026-11-26; BUILT the same day: lessons/aws*.txt 89 points, DVA-C03 bank exam-aws*.txt 146 questions, see STATUS.md Round 17)

Why (owner's resume: an AWS Discovery Day workshop only): most senior Java job posts expect cloud. This deck takes a Java
developer from zero to building, deploying and running Spring services on AWS, including AI on AWS.
Deck key `aws`, name "AWS for Java developers", code `AWS`, colour `#c26a00` (AWS-style orange, not the logo).
Hub group: **Cloud**. Level: beginner → intermediate → early advanced.

## Certifications it prepares for (go into Prepare › Certifications when the lessons exist)
- **Cloud Practitioner (CLF-C02):** foundation; chapters 1-6 and 14.
- **Developer Associate:** the main target. **DVA-C03 replaces DVA-C02 on 1 Dec 2026** (C02's last day 30 Nov 2026).
  65 questions (50 scored), 130 minutes, US$150. Domains unchanged: development 30%, security 26%, testing and deployment 22%,
  troubleshooting and optimisation 22%. New in C03: AI security (agents, prompt injection, tool permissions), AI-assisted
  development, containers (ECR, ECS, EKS, Fargate), Bedrock, Bedrock AgentCore, Amazon Q, Kiro, Data Firehose, PrivateLink.
- **AI Practitioner (AIF-C01):** pairs with the AI decks; chapter 13.
- Check every figure on aws.amazon.com before booking.

## Chapters (about 15, about 90 points)
| # | Chapter | Covers |
|---|---|---|
| 1 | Cloud and AWS basics | Regions and AZs, shared responsibility, the console and CloudShell, pricing, free tier, **billing alarms first** |
| 2 | IAM | Users, groups, roles, policies (JSON), least privilege, MFA, roles for services, the credentials chain |
| 3 | Compute: EC2 | Instances and types, AMIs, security groups, key pairs, user data, Auto Scaling, a Spring Boot jar on EC2 |
| 4 | Storage | S3 (buckets, storage classes, presigned URLs, events, versioning), EBS, EFS |
| 5 | Databases | RDS and Aurora (PostgreSQL), DynamoDB (keys, indexes, single-table design basics), ElastiCache |
| 6 | Networking | VPC, subnets, route tables, NAT, security groups vs NACLs, ALB, Route 53, CloudFront |
| 7 | Serverless | Lambda with Java (cold starts, SnapStart), API Gateway, Step Functions, EventBridge |
| 8 | Containers | ECR, ECS on Fargate, EKS overview, a Spring Boot image end to end |
| 9 | Messaging and streaming | SQS, SNS, fan-out, dead-letter queues, Kinesis / Data Firehose, MSK (Kafka) |
| 10 | Deployment and IaC | CloudFormation, **CDK in Java**, SAM, CodeBuild / CodePipeline vs GitHub Actions, blue/green |
| 11 | Security services | KMS, Secrets Manager, Parameter Store, WAF, PrivateLink, encryption at rest and in transit |
| 12 | Observability and troubleshooting | CloudWatch logs, metrics, alarms, X-Ray, common errors (throttling, timeouts, permissions) |
| 13 | AI on AWS | Bedrock (models, knowledge bases, guardrails, agents, AgentCore), Amazon Q / Kiro, SageMaker in one point, AI security (DVA-C03 task 2.3) |
| 14 | Well-Architected and cost | The six pillars, cost tools, reserved vs savings plans vs spot, tagging |
| 15 | Java on AWS | AWS SDK for Java v2, Spring Cloud AWS, retries and timeouts, local testing (LocalStack / Testcontainers) |

## Extras
- Mock-exam bank for DVA-C03 (target 150+ questions, by domain), like the OCP and Spring banks.
- Interview questions ("design this on AWS", cost trade-offs), drills (IAM policy reading, "why is this Lambda timing out").
- Mastery project: deploy the Orders service (Spring project) on ECS Fargate + RDS + SQS with CDK, CI, alarms.

## Tablet now, PC later
- Tablet: the AWS console and **CloudShell** (a browser terminal with the AWS CLI) work on a tablet; most labs fit.
- PC later: CDK in Java, Docker images, SAM local. Free tier: set a billing alarm before any lab.

## Verification
- AWS docs and the official DVA-C03 exam guide; service limits and prices change, so tag them with dates.
