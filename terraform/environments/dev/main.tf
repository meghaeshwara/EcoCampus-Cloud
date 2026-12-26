terraform {
  required_version = ">= 1.5.0"

  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 4.0"
    }
  }
}

provider "azurerm" {
  features {}

  resource_provider_registrations = "none"
}

resource "azurerm_resource_group" "ecocampus" {
  name     = "rg-ecocampus-dev"
  location = var.location

  tags = {
    project     = "EcoCampus Cloud"
    environment = "development"
    managed_by  = "Terraform"
  }
}

resource "azurerm_virtual_network" "ecocampus" {
  name                = "vnet-ecocampus-dev"
  location            = azurerm_resource_group.ecocampus.location
  resource_group_name = azurerm_resource_group.ecocampus.name
  address_space       = ["10.0.0.0/16"]

  tags = {
    project = "EcoCampus Cloud"
  }
}
