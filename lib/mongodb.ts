import { MongoClient, ServerApiVersion } from "mongodb"

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined
}

let clientPromise: Promise<MongoClient>

function getClientPromise() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error("MONGODB_URI is not set. Add it in Vars (server-only).")
  }

  if (!global._mongoClientPromise) {
    const client = new MongoClient(uri, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
    })
    global._mongoClientPromise = client.connect()
  }
  return global._mongoClientPromise
}

export async function getDb() {
  clientPromise = clientPromise || getClientPromise()
  const client = await clientPromise
  const dbName = process.env.MONGODB_DB_NAME || "news_app"
  return client.db(dbName)
}
