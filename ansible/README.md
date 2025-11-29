# Ansible Automation Plan for TaskFlow

Goals:
- Prepare servers or nodes for running TaskFlow and monitoring stack.
- Keep configuration repeatable and version-controlled.

Playbooks we plan to create:
1. install-docker.yml
   - Install Docker engine on target hosts.
   - Enable and start Docker service.

2. prepare-monitoring-node.yml
   - Install Node Exporter.
   - Open required firewall ports.
   - Configure service to start on boot.

3. k8s-prereqs.yml (if needed)
   - Install kubectl and required CLI tools on admin host.
   - Configure kubeconfig.

Inventory:
- Group hosts by roles:
  - app_nodes
  - monitoring_nodes
  - admin_nodes
