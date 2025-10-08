output.tf

output "frontend_url" {
  value = "http://${aws_s3_bucket.frontend.bucket}.s3-website-${var.region}.amazonaws.com"
}

output "backend_url" {
  value = "http://${aws_api_gateway.rest_api.invoke_url}"
}

output "database_endpoint" {
  value = "${aws_db_instance.main.endpoint}"
}

output "bucket_name" {
  value = "${aws_s3_bucket.frontend.bucket}"
}