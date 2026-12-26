output "resource_group_name" {
  description = "EcoCampus Azure resource group"
  value       = azurerm_resource_group.ecocampus.name
}

output "virtual_network_name" {
  description = "EcoCampus virtual network"
  value       = azurerm_virtual_network.ecocampus.name
}

output "virtual_network_address_space" {
  description = "Virtual network address range"
  value       = azurerm_virtual_network.ecocampus.address_space
}
