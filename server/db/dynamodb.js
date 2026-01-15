import { DynamoDBClient } from "@aws-sdk/client-dynamodb"; // Core client
import { DynamoDBDocumentClient, PutCommand, GetCommand, ScanCommand, UpdateCommand, DeleteCommand } from "@aws-sdk/lib-dynamodb"; // Commands

import dotenv from "dotenv";
dotenv.config();

const client = new DynamoDBClient({
  region: process.env.AWS_REGION,
  endpoint: process.env.DYNAMODB_ENDPOINT,
  credentials: {
    accessKeyId: "dummy",
    secretAccessKey: "dummy"
  }
});

export const docClient = DynamoDBDocumentClient.from(client);
