include .env.tf

tf-init:
	dotenvx run -f .env.tf -- terraform -chdir=$(TF_BASE_DIR)/environments/$(ENV) init -backend-config=backend-config.hcl

tf-destroy:
	dotenvx run -f .env.tf -- terraform -chdir=$(TF_BASE_DIR)/environments/$(ENV) destroy