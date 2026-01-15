import { generateUUID } from "../utils/uuid.js";
import {docClient} from "../db/dynamodb.js";
import { DynamoDBDocumentClient, PutCommand, GetCommand, ScanCommand, UpdateCommand, DeleteCommand } from "@aws-sdk/lib-dynamodb"; // Commands

const TABLE = process.env.TASK_TABLE;
export const createTask = (req, res) => {

 try {
    const { title } = req.body;

    if (!title) { //Validate input field
        return res.status(400).json({ message: "Title is required" });
    }

    const task = {
        id: generateUUID(),
        title,
        completed: false,
        createdAt: new Date().toISOString()
    };

    //Create new task
    docClient.send(
        new PutCommand({
          TableName: process.env.TASK_TABLE,
          Item: task
        })
      );

    res.status(201).json({"message" : "Task has been created successfully", "data" : task});
 } catch (err) { console.log(err.message)
    res.status(400).json({message : "Bad Request"})
 }
};

// Get task by ID
export const getTaskById = async (req, res) => {
    try {
      const { id } = req.params; console.log(id)
      const { Item } = await docClient.send(new GetCommand({ TableName: TABLE, Key: { id: id } }));;
      if (!Item) return res.status(404).json({ message: "Task not found" });
      return res.status(200).json(Item);
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  };
  
  // Update task
  export const updateTask = async (req, res) => {
    try {
      const { id } = req.params;
      const { title, completed } = req.body;
  
        let updateExp = [];
        let expAttrNames = {};
        let expAttrValues = {};

        if (title !== undefined) {
            updateExp.push("#title = :title");
            expAttrNames["#title"] = "title";
            expAttrValues[":title"] = title;
        }

        if (completed !== undefined) {
            updateExp.push("completed = :completed");
            expAttrValues[":completed"] = completed;
        }

        if (updateExp.length === 0) {
            return res.status(400).json({ message: "Nothing to update" });
        }

        const params = {
            TableName: TABLE,
            Key: { id },
            UpdateExpression: "set " + updateExp.join(", "),
            ExpressionAttributeNames: expAttrNames,
            ExpressionAttributeValues: expAttrValues,
            ReturnValues: "ALL_NEW"
        };

        const Attributes = await docClient.send(new UpdateCommand(params));

      if (!Attributes) return res.status(404).json({ message: "Task not found" });
      return res.status(200).json({"message" : "Task updated successfully", "data": Attributes});
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  };
  
  // Delete task
  export const deleteTask = async (req, res) => {
    try {
      const { id } = req.params;
      await docClient.send(new DeleteCommand({ TableName: TABLE, Key: { id: id } }));
      return res.status(200).json({ message: "Task deleted" });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  };

  // Get all tasks
export const getAllTasks = async (req, res) => {
    try {
      const data = await docClient.send(new ScanCommand({ TableName: TABLE }));;
      return res.status(200).json(data.Items || []);
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  };