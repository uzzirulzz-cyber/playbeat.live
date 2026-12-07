import { S3Client, ListBucketsCommand } from "@aws-sdk/client-s3";

let s3: S3Client | null = null;

function getS3() {
  if (!s3) {
    s3 = new S3Client({
      endpoint: process.env.AWS_ENDPOINT_URL_S3,
      region: process.env.AWS_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
      },
      forcePathStyle: true,
    });
  }
  return s3;
}

export const BUCKET_NAME = "uploads";

export async function testS3Connection() {
  try {
    await getS3().send(new ListBucketsCommand({}));
    return { ok: true, bucket: BUCKET_NAME };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}
