resource "aws_s3_bucket" "web_dev_mastery_bucket" {
  bucket = "web-dev-mastery-platform-bucket"
  acl    = "private"

  tags = {
    Name        = "Web Dev Mastery Platform Bucket"
    Environment = "Production"
  }
}

resource "aws_s3_bucket_policy" "web_dev_mastery_bucket_policy" {
  bucket = aws_s3_bucket.web_dev_mastery_bucket.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Principal = "*"
        Action = "s3:GetObject"
        Resource = "${aws_s3_bucket.web_dev_mastery_bucket.arn}/*"
        Condition = {
          StringEquals = {
            "aws:SourceArn" = "arn:aws:cloudfront::YOUR_ACCOUNT_ID:distribution/YOUR_DISTRIBUTION_ID"
          }
        }
      }
    ]
  })
}

resource "aws_cloudfront_distribution" "web_dev_mastery_distribution" {
  origin {
    domain_name = aws_s3_bucket.web_dev_mastery_bucket.bucket_regional_domain_name
    origin_id   = "S3Origin"

    s3_origin_config {
      origin_access_identity = aws_cloudfront_origin_access_identity.web_dev_mastery_identity.id
    }
  }

  enabled             = true
  is_ipv6_enabled     = true
  default_root_object = "index.html"

  default_cache_behavior {
    target_origin_id = "S3Origin"

    viewer_protocol_policy = "redirect-to-https"
    allowed_methods       = ["GET", "HEAD"]
    cached_methods        = ["GET", "HEAD"]

    forwarded_values {
      query_string = false
    }

    min_ttl     = 0
    default_ttl = 86400
    max_ttl     = 31536000
  }

  viewer_certificate {
    cloudfront_default_certificate = true
  }

  tags = {
    Name        = "Web Dev Mastery Distribution"
    Environment = "Production"
  }
}

resource "aws_cloudfront_origin_access_identity" "web_dev_mastery_identity" {
  comment = "Origin Access Identity for Web Dev Mastery Platform"
}