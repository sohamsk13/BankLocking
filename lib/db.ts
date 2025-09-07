import { MongoClient } from "mongodb"

const uri = process.env.MONGODB_URI
if (!uri) {
  throw new Error("MONGODB_URI is not set in environment variables")
}

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined
}

let client: MongoClient
let clientPromise: Promise<MongoClient>

if (!global._mongoClientPromise) {
  client = new MongoClient(uri, {})
  global._mongoClientPromise = client.connect()
}
clientPromise = global._mongoClientPromise

export async function getDb() {
  const client = await clientPromise
  return client.db() // default DB from URI
}

export type Collections = {
  users: any
  otp_logs: any
  email_tokens: any
  audit_logs: any
  payment_logs: any
  access_logs: any
}

export async function getCollections(): Promise<Collections> {
  const db = await getDb()
  return {
    users: db.collection("users"),
    otp_logs: db.collection("otp_logs"),
    email_tokens: db.collection("email_tokens"),
    audit_logs: db.collection("audit_logs"),
    payment_logs: db.collection("payment_logs"),
    access_logs: db.collection("access_logs"),
  }
}
