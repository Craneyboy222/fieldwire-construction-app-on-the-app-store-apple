provider "aws" {
  region = "us-west-2"
}

resource "aws_s3_bucket" "app_bucket" {
  bucket = "enterprise-app-bucket"
  acl    = "private"
}

resource "aws_rds_cluster" "app_db" {
  cluster_identifier      = "enterprise-app-db"
  engine                  = "aurora-postgresql"
  master_username         = "admin"
  master_password         = "${var.db_password}"
  backup_retention_period = 7
}

resource "aws_eks_cluster" "app_cluster" {
  name     = "enterprise-app-cluster"
  role_arn = "${var.eks_role_arn}"

  vpc_config {
    subnet_ids = "${var.subnet_ids}"
  }
}
