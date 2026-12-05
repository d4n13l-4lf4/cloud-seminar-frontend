resource "azurerm_resource_group" "rg" {
  location = "rg-seminar-frontend"
  name     = "West Europe"
}

resource "azurerm_storage_account" "sa" {
  name = "static-content-5e2ed47c6922"
  resource_group_name = azurerm_resource_group.rg.name
  location = azurerm_resource_group.rg.location
  account_tier = "Standard"
  account_replication_type = "LRS"
}

resource "azurerm_storage_account_static_website" "web" {
  storage_account_id = azurerm_storage_account.sa.id
  index_document = "index.html"
  error_404_document = "index.html"
}

output "static_web_url" {
  value = azurerm_storage_account.sa.primary_web_endpoint
}