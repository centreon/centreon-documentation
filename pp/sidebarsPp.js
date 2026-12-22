module.exports = {
  pp: [
    {
      type: "doc",
      id: "integrations/plugin-packs/welcome",
    },
    {
      type: "category",
      label: "Getting started with Monitoring Connectors",
      link: {
        type: "doc",
        id: "welcome",
      },
      items: [
        {
          type: "doc",
          id: "monitoring-connectors-basics",
        },
        {
          type: "doc",
          id: "installing-connectors",
        },
        {
          type: "doc",
          id: "using-connectors",
        },
        {
          type: "doc",
          id: "integrations/plugin-packs/getting-started/how-to-guides/plugin-customization",
        },
        {
          type: "doc",
          id: "connectors-test",
        },
        {
          type: "doc",
          id: "integrations/plugin-packs/getting-started/how-to-guides/connectors-licenses",
        },
      ],
    },
    {
      type: "category",
      label: "Connector types and configuration",
      link: {
        type: "doc",
        id: "types-of-connectors",
      },
      items: [
        {
          type: "category",
          label: "Agent-based connectors",
          link: {
            type: "doc",
            id: "agent-based",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/getting-started/how-to-guides/cma/cma",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/getting-started/how-to-guides/centreon-nsclient-tutorial",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/getting-started/how-to-guides/telegraf",
            },
          ],
        },
        {
          type: "category",
          label: "API-based connectors",
          link: {
            type: "doc",
            id: "api-based",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/getting-started/how-to-guides/azure-credential-configuration",
            },
          ],
        },
        {
          type: "category",
          label: "Protocol-based connectors",
          link: {
            type: "doc",
            id: "protocol-based",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/getting-started/how-to-guides/windows-winrm-wsman-tutorial",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/getting-started/how-to-guides/collect-openmetrics",
            },
          ],
        },
        {
          type: "doc",
          id: "snmp-based",
        },
        {
          type: "doc",
          id: "integrations/plugin-packs/getting-started/how-to-guides/additional-connector-configuration",
        },
      ],
    },
    {
      type: "doc",
      id: "integrations/plugin-packs/getting-started/how-to-guides/troubleshooting-plugins",
    },
    {
      type: "category",
      label: "How connectors work",
      link: {
        type: "generated-index",
      },
      items: [
        {
          type: "doc",
          id: "workflow-host-check",
        },
        {
          type: "doc",
          id: "workflow-service-check",
        },
        {
          type: "doc",
          id: "workflow-host-discovery",
        },
        {
          type: "doc",
          id: "workflow-service-discovery",
        },
      ],
    },
    {
      type: "doc",
      id: "integrations/plugin-packs/releases/release-notes",
    },
    {
      type: "category",
      label: "Developers Center",
      link: {
        type: "generated-index",
      },
      items: [
        {
          type: "doc",
          id: "integrations/plugin-packs/getting-started/develop-plugin",
        },
        {
          type: "doc",
          id: "integrations/plugin-packs/getting-started/how-to-guides/rust-collections",
        },
      ],
    },
    {
      type: "category",
      label: "Connector catalog",
      collapsed: true,
      link: {
        type: "generated-index",
      },
      items: [
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-peoplesoft-jmx'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-pfsense-fauxapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-php-apc-web'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-php-fpm-web'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-pineapp-securemail-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-podman-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-prometheus-alertmanager-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-prometheus-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-proxmox-mg-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-pvx-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-quadstor-cma'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-quadstor-nrpe'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-monitoring-quanta-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-rabbitmq-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-rapidrecovery-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-redis-rlec-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-redis-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-redis-sentinel'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-rrdcached'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-rubrik-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-rubrik-graphql'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-rudder-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-sahipro-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-sailpoint-identitynow-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-salesforce-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-monitoring-scom-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-selenium'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-sendmail-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-antivirus-skyhigh-webgateway-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-skype-2015-mssql'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-slack-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-smartermail-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-solr-jmx'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-monitoring-speedtest'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-monitoring-splunk-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-squid-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-netbackup-cma'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-netbackup-nrpe'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-netbackup-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-thales-mistral-vs9-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-webservers-tomcat-jmx'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-webservers-tomcat-webmanager'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-tosca-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-trendmicro-iwsva-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-varnish-nrpe'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-veeam-vbr-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-veeam-vbem-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-veeam-centreon-monitoring-agent'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-veeam-nrpe'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-veeam-nsclient-05-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-veeam-vone-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-veeam-wsman'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-backupexec-nscp-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-vernemq-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-vmware-vcsa-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-vmware-vcsa-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-wallix-bastion-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-wazuh-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-weblogic-jmx'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-video-zixi-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-zookeeper-jmx'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-monitoring-zscaler-zdx-api'
        }
      ]
    },
    {
      type: 'category',
      label: 'Blockchain',
      link: {
        type: 'generated-index'
      },
      items: [
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/blockchain-hyperledger-exporter'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/blockchain-parity-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/blockchain-parity-ethpoller-restapi'
        }
      ]
    },
    {
      type: 'category',
      label: 'Centreon',
      link: {
        type: 'generated-index'
      },
      items: [
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-monitoring-centreon-central'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-monitoring-centreon-database'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-monitoring-centreon-experience-monitoring-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-monitoring-centreon-clm-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-monitoring-centreon-map-jmx'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-monitoring-centreon-map-engine-actuator'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-monitoring-centreon-map4-jmx'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-monitoring-centreon-mbi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-monitoring-centreon-poller'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-monitoring-centreon-sql-metrics'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-monitoring-centreon-ha'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-gorgone-restapi'
        }
      ]
    },
    {
      type: 'category',
      label: 'Cloud',
      link: {
        type: 'generated-index'
      },
      items: [
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-apigateway'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-backup'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-cloudfront'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-cloudwatch'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-cloudwatchlogs'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-directconnect'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-ebs'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-ec2'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-efs'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-elasticache'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-fsx'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-kinesis'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-rds'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-s3'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-ses'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-sns'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-sqs'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-billing'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-cloudtrail'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-cloudwatch-discover'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-elb'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-health'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-lambda'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-transitgateway'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-aws-vpn'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-management-apimanagement'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-devtools-appconfiguration'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-web-appservice'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-web-appserviceplan'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-network-appgateway'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-management-applicationinsights'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-management-automation'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-database-redis'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-network-cdn'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-classicstorage-storageaccount'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-storage-acr'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-database-cosmosdb'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-datafactory-factories'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-database-mariadb'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-database-mysql'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-database-postgresql'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-management-discover'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-database-elasticpool'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-integration-eventgrid'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-analytics-eventhubs'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-network-expressroute'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-network-firewall'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-network-frontdoor'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-compute-functions'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-management-insightsmetrics'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-security-keyvault'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-compute-aks'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-network-loadbalancer'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-management-loganalytics'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-management-costs'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-management-monitor'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-network-networkinterface'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-policyinsights-policystates'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-network-publicip'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-management-recovery'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-management-resource'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-integration-servicebus'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-web-signalr'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-database-sqldatabase'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-database-sqlmanagedinstance'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-database-sqlserver'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-storage-storageaccount'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-storage-storagesync'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-network-trafficmanager'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-compute-virtualmachine'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-compute-vmscalesets'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-network-virtualnetwork'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-azure-network-vpngateway'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-cadvisor-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-prometheus-cadvisor-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-cloudfoundry-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-docker-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-gcp-cloudsql-mysql'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-gcp-compute-computeengine'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-gcp-management-stackdriver'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-gcp-storage'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-ibm-softlayer-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-iics-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-kubernetes-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-prometheus-kubernetes-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-prometheus-node-exporter-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-microsoft-office365-azuread'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-microsoft-office365-management'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-microsoft-office365-onedrive'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-microsoft-office365-exchange'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-microsoft-office365-sharepoint'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-microsoft-office365-skype'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-microsoft-office365-teams'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-openshift-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-openstack-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-outscale'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-ovh-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-talend-tmc-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-vmware-velocloud-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/cloud-zscaler-ztb-restapi'
        }
      ]
    },
    {
      type: 'category',
      label: 'Database',
      link: {
        type: 'generated-index'
      },
      items: [
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-couchdb-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-db2'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-elasticsearch'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-elasticsearch'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-firebird'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-influxdb'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-informix'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-informix-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-mssql'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-mongodb'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-mysql'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-oracle'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-postgresql'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-redis-cli'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-redis'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-rrdtool'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-sap-hana'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-sybase'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-databases-warp10-sensision'
        }
      ]
    },
    {
      type: 'category',
      label: 'Hardware-server',
      link: {
        type: 'generated-index'
      },
      items: [
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-kvm-adder-aim-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-aeg-acm-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-video-appeartv-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-camera-avigilon-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-kvm-avocent-acs-6000-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-kvm-avocent-acs-8000-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-video-axis-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-barco-cs-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-cisco-ces-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-cisco-cts-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-cisco-ucs-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-dell-cmc-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-dell-idrac-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-dell-omem-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-dell-openmanage-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-dell-vxm-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-eltek-enexus-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-fujitsu-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-camera-hanwha-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-camera-hikvision-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-hikvision-nvr-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-hms-ewon-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-hms-netbiter-argos-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-hp-blade-chassis-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-hp-ilo-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-hp-ilo-xmlapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-hp-oneview-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-hp-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-huawei-hmm-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-huawei-ibmc-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-ibm-bladecenter-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-ibm-hmc-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-ibm-imm-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-lenovo-xcc-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-masterclock-ntp100gps-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-camera-mobotix-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-nvidia-gpu-smi-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-camera-optelecom-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-pexip-infinity-managementapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-polycom-groupseries-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-polycom-trio-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-device-safenet-keysecure-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-sun-mgmtcards'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-sun-mseries-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-sun-sfxxk-pssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-supermicro-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-supermicro-bmc-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-supermicro-superdoctor-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-timelinkmicro-tms6001-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-servers-xfusion-ibmc-snmp'
        }
      ]
    },
    {
      type: 'category',
      label: 'Network',
      link: {
        type: 'generated-index'
      },
      items: [
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-3com-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-loadbalancers-a10-ax-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-acmepacket-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-adva-fsp150-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-adva-fsp3000-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-aerohive-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-switchs-alcatel-omniswitch-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-allied-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-alvarion-breezeaccess-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-switchs-arista-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-firewalls-arkoon-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-aruba-cppm-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-aruba-instant-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-aruba-orchestrator-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-switchs-aruba-standard-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-aruba-aoscx-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-athonet-epc-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-routers-atrica-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-atto-fibrebridge-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-aviat-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-backbox-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-barracuda-cloudgen-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-barracuda-bma-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-beeware-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-bgp-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-generic-bluecoat-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-switchs-brocade-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cambium-cnpilot-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cambium-epmp-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-security-cato-networks-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-chapsvision-crossing-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-firewalls-checkpoint-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-apic-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-firewalls-cisco-asa-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-callmanager-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-callmanager-sxml'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-esa-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-esa-xmlapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-firepower-fmc-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-firepower-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-ironport-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-meraki-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-meraki-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-prime-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-switchs-cisco-smallbusiness-standard-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-standard-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-standard-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-umbrella-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-vcs-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-voice-gateway-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-waas-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-wap-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cisco-wlc-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-citrix-appacceleration-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-loadbalancers-netscaler-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-citrix-sdx-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-colubris-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-cyberoam-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-dlink-dgs3100-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-dlink-standard-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-dell-6200'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-dell-6200-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-dell-nseries-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-dell-n4000'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-dell-os10-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-dell-sseries-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-switchs-dell-xseries-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-denyall-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-digi-anywhereusb-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-digi-portservers-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-digi-portserverts-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-digi-sarian-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-efficientip-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-enterasys-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-evertz-fc7800-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-nortel-standard-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-extreme-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-loadbalancers-f5-bigip-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-fiberstore-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-firewalls-forcepoint-sdwan-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-fortinet-fortiadc-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-fortinet-fortiauthenticator-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-fortinet-fortiauthenticator-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-fortinet-fortigate-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-firewalls-fortinet-fortigate-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-fortinet-fortimail-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-fortinet-fortimanager-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-fortinet-fortiswitch-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-fortinet-fortiweb-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-freebox-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-fritzbox-upnp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-device-gorgy-ntpserver-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-h3c-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-switchs-hirschmann-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-hp-moonshot-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-switchs-hp-procurve-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-hp-standard-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-hp-vc-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-hpe-athonet-alertmanager-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-hpe-athonet-node-exporter-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-huawei-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-huawei-wlc-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-ibm-bladecenter-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-infoblox-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-switchs-juniper-ex-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-juniper-ggsn-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-juniper-isg-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-routers-juniper-mseries-netconf'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-routers-juniper-mseries-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-firewalls-juniper-mag-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-firewalls-juniper-sa-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-firewalls-juniper-srx-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-firewalls-juniper-ssg-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-juniper-trapeze-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-kairos-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-loadbalancers-kemp-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-keysight-nvos-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-lenovo-flexsystem-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-lenovo-rackswitch-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-libraesva-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-meru-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-sensors-messpc-ethernetbox-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-microsens-g6-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-mikrotik-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-mitel-3300icp-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-moxa-switch-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-switchs-mrv-optiswitch-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-netasq-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-netgear-mseries-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-netgear-sseries-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-loadbalancers-netscaler-mpx8000-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-nokia-isam-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-nokia-timos-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-nvidia-mellanox-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-oneaccess-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-opengear-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-oracle-infiniband-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-oracle-otd-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-firewalls-paloalto-standard-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-firewalls-paloalto-standard-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-firewalls-paloalto-standard-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-patton-smartnode-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-routers-peplink-balance-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-peplink-pepwave-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-perle-ids-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-firewalls-pfsense-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-rad-airmux-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-radware-alteon-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-raisecom-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-routers-redback-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-riverbed-interceptor-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-riverbed-steelhead-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-ruckus-icx-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-ruckus-scg-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-ruckus-smartzone-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-ruckus-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-ruckus-zonedirector-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-ruggedcom'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-securactive-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-silverpeak-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-firewalls-sonicwall-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-sophos-es-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-firewalls-stonesoft'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-stormshield-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-stormshield-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-stormshield-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-symbol-wing-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-teldat-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-teltonika-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-tplink-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-ubiquiti-airfiber-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-ubiquiti-edge-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-ubiquiti-unifi-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-ucopia-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-vectra-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-versa-director-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-versa-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-viptela-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-watchguard-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-waystream-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-westermo-standard-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-zyxel-snmp'
        }
      ]
    },
    {
      type: 'category',
      label: 'Operating-system',
      link: {
        type: 'generated-index'
      },
      items: [
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-aix-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-aix-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/base-generic'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-f5os-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-freebsd-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-hpux-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-as400'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-as400-connector'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-linux-centreon-monitoring-agent'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-linux-nrpe'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-linux-nrpe3'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-linux-nrpe4'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-linux-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-linux-snmp-rs'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-linux-snmpv3'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-linux-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-linux-telegraf-agent'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-mac-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-picos-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-solaris-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-windows-centreon-monitoring-agent'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-windows-nrpe'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-windows-nsclient-05-nrpe'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-windows-nsclient-05-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-windows-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-windows-snmp-rs'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-windows-telegraf-agent'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/operatingsystems-windows-wsman'
        }
      ]
    },
    {
      type: 'category',
      label: 'Printer',
      link: {
        type: 'generated-index'
      },
      items: [
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-printers-standard-rfc3805-snmp'
        }
      ]
    },
    {
      type: 'category',
      label: 'Protocol',
      link: {
        type: 'generated-index'
      },
      items: [
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-bgp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/infrastructure-dhcp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-dns'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-ftp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-snmp-rs'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-http'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-imap'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-jmx'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-ldap'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-modbus'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-ntp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-ospf'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/infrastructure-pop'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-cifs'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-dhcp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-sftp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-udp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-whois'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-radius'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-smtp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-tcp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-telnet'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-tftp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-protocol-x509'
        }
      ]
    },
    {
      type: 'category',
      label: 'Sensor',
      link: {
        type: 'generated-index'
      },
      items: [
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-abb-cms700-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-sensors-akcp-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-sensors-apc-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-sensors-comet-p8000-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-sensors-geist-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-sensors-hwgste-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-sensors-jacarta-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-lmsensors-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-sensors-netbotz-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-sensors-rittal-cmc3-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-sensors-sensorip-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-sensors-serverscheck-sensorgateway-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-sensors-sensormetrix-em01-web'
        }
      ]
    },
    {
      type: 'category',
      label: 'Storage',
      link: {
        type: 'generated-index'
      },
      items: [
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-adic-tape-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-avid-isis-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-bdt-multistak-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-buffalo-terastation-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-datacore-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-dell-compellent-api'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-dell-compellent-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-dell-equallogic-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-dell-fluidfs-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-dell-md3000-smcli'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-dell-me4-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-dell-ml6000-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-dell-powerstore-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-dell-tl2000-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-emc-celerra-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-emc-clariion-navisphere'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-emc-datadomain-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-emc-isilon-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-backup-emc-recoverypoint-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-emc-symmetrix-cma'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-emc-symmetrix-nrpe'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-emc-symmetrix-nsclient-05-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-emc-unisphere-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-emc-vplex-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-emc-xtremio-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-exagrid-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-fujitsu-eternus-dx-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hitachi-eseries-cma'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hitachi-hcp-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hitachi-hnas-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hitachi-standard-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hp-3par-7000-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hp-3par-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hp-eva-cli'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hp-lefthand-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hp-msa2000-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hp-msl-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hp-p2000-xmlapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hp-storeonce-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hp-storeonce3-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hp-storeonce4-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hp-storeonce-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hpe-alletra-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-hpe-primera-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-huawei-oceanstor-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-ibm-ds3000-smcli'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-ibm-ds4000-smcli'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-ibm-ds5000-smcli'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-ibm-fs900-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-ibm-flashsystem-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-ibm-storwize-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-ibm-ts2900-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-ibm-ts3100-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-ibm-ts3200-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-ibm-ts3500-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-kaminario-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-lenovo-iomega-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-lenovo-sseries-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-netapp-ontap-oncommandapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-netapp-ontap-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-netapp-ontap-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-netapp-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-netapp-santricity-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-netapp-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-netgear-readynas-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-nimble-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-nimble-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-oracle-zs-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-oracle-zs-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-overland-neo-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-panzura-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-purestorage-flasharray-legacy-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-purestorage-flasharray-v2-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-purestorage-flashblade-v2-restapi'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-purestorage-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-qnap-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-qsan-nas-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-quantum-dxi-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-quantum-scalar-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-storagetek-sl-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-synology-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-veritas-nba-ssh'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-violin-3000-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-storage-wd-nas-snmp'
        }
      ]
    },
    {
      type: 'category',
      label: 'Toip-voip',
      link: {
        type: 'generated-index'
      },
      items: [
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-telephony-alcatel-oxe-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-voip-asterisk'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-audiocodes-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-telephony-avaya-aes-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-telephony-avaya-cm-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-telephony-avaya-mediagateway-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-polycom-dma-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-polycom-hdx-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-polycom-rmx-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-devices-polycom-rprm-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/network-sonus-sbc-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/applications-voip-xivo'
        }
      ]
    },
    {
      type: 'category',
      label: 'Ups-pdu',
      link: {
        type: 'generated-index'
      },
      items: [
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-ups-alpha-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-ats-apc'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-pdu-apc-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-ups-apc-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-pdu-clever-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-pdu-cyberpower-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-ups-cyberpower-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-ats-eaton-snmp'
        },
        {
          type: 'doc',
          id: 'integrations/plugin-packs/procedures/hardware-pdu-eaton-snmp'
        },
        {
          type: "category",
          label: "Blockchain",
          link: {
            type: "generated-index",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/blockchain-hyperledger-exporter",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/blockchain-parity-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/blockchain-parity-ethpoller-restapi",
            },
          ],
        },
        {
          type: "category",
          label: "Centreon",
          link: {
            type: "generated-index",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-monitoring-centreon-central",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-monitoring-centreon-database",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-monitoring-centreon-experience-monitoring-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-monitoring-centreon-clm-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-monitoring-centreon-map-jmx",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-monitoring-centreon-map-engine-actuator",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-monitoring-centreon-map4-jmx",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-monitoring-centreon-mbi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-monitoring-centreon-poller",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-monitoring-centreon-sql-metrics",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-monitoring-centreon-ha",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-gorgone-restapi",
            },
          ],
        },
        {
          type: "category",
          label: "Cloud",
          link: {
            type: "generated-index",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-apigateway",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-backup",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-cloudfront",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-cloudwatch",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-cloudwatchlogs",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-directconnect",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-ebs",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-ec2",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-efs",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-elasticache",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-fsx",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-kinesis",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-rds",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-s3",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-ses",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-sns",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-sqs",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-billing",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-cloudtrail",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-cloudwatch-discover",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-elb",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-health",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-lambda",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-transitgateway",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-aws-vpn",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-management-apimanagement",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-devtools-appconfiguration",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-web-appservice",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-web-appserviceplan",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-network-appgateway",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-management-applicationinsights",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-management-automation",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-database-redis",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-network-cdn",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-classicstorage-storageaccount",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-storage-acr",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-database-cosmosdb",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-datafactory-factories",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-database-mariadb",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-database-mysql",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-database-postgresql",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-management-discover",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-database-elasticpool",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-integration-eventgrid",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-analytics-eventhubs",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-network-expressroute",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-network-firewall",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-network-frontdoor",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-compute-functions",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-management-insightsmetrics",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-security-keyvault",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-compute-aks",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-network-loadbalancer",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-management-loganalytics",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-management-costs",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-management-monitor",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-network-networkinterface",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-policyinsights-policystates",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-network-publicip",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-management-recovery",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-management-resource",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-integration-servicebus",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-web-signalr",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-database-sqldatabase",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-database-sqlmanagedinstance",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-database-sqlserver",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-storage-storageaccount",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-storage-storagesync",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-network-trafficmanager",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-compute-virtualmachine",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-compute-vmscalesets",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-network-virtualnetwork",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-azure-network-vpngateway",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-cadvisor-api",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-prometheus-cadvisor-api",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-cloudfoundry-api",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-docker-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-gcp-cloudsql-mysql",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-gcp-compute-computeengine",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-gcp-management-stackdriver",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-gcp-storage",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-ibm-softlayer-api",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-iics-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-kubernetes-api",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-prometheus-kubernetes-api",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-prometheus-node-exporter-api",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-microsoft-office365-azuread",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-microsoft-office365-management",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-microsoft-office365-onedrive",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-microsoft-office365-exchange",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-microsoft-office365-sharepoint",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-microsoft-office365-skype",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-microsoft-office365-teams",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-openshift-api",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-openstack-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-outscale",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-ovh-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-talend-tmc-api",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-vmware-velocloud-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/cloud-zscaler-ztb-restapi",
            },
          ],
        },
        {
          type: "category",
          label: "Database",
          link: {
            type: "generated-index",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-couchdb-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-db2",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-elasticsearch",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-elasticsearch",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-firebird",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-influxdb",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-informix",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-informix-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-mssql",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-mongodb",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-mysql",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-oracle",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-postgresql",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-redis-cli",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-redis",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-rrdtool",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-sap-hana",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-sybase",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-databases-warp10-sensision",
            },
          ],
        },
        {
          type: "category",
          label: "Hardware-server",
          link: {
            type: "generated-index",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-kvm-adder-aim-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-aeg-acm-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-video-appeartv-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-camera-avigilon-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-kvm-avocent-acs-6000-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-kvm-avocent-acs-8000-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-video-axis-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-barco-cs-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-cisco-ces-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-cisco-cts-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-cisco-ucs-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-dell-cmc-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-dell-idrac-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-dell-omem-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-dell-openmanage-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-dell-vxm-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-eltek-enexus-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-fujitsu-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-camera-hanwha-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-camera-hikvision-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-hikvision-nvr-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-hms-ewon-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-hms-netbiter-argos-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-hp-blade-chassis-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-hp-ilo-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-hp-ilo-xmlapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-hp-oneview-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-hp-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-huawei-hmm-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-huawei-ibmc-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-ibm-bladecenter-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-ibm-hmc-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-ibm-imm-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-lenovo-xcc-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-masterclock-ntp100gps-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-camera-mobotix-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-nvidia-gpu-smi-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-camera-optelecom-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-pexip-infinity-managementapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-polycom-groupseries-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-polycom-trio-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-device-safenet-keysecure-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-sun-mgmtcards",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-sun-mseries-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-sun-sfxxk-pssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-supermicro-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-supermicro-bmc-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-supermicro-superdoctor-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-timelinkmicro-tms6001-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-servers-xfusion-ibmc-snmp",
            },
          ],
        },
        {
          type: "category",
          label: "Network",
          link: {
            type: "generated-index",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-3com-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-loadbalancers-a10-ax-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-acmepacket-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-adva-fsp150-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-adva-fsp3000-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-aerohive-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-switchs-alcatel-omniswitch-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-allied-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-alvarion-breezeaccess-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-switchs-arista-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-firewalls-arkoon-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-aruba-cppm-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-aruba-instant-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-aruba-orchestrator-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-switchs-aruba-standard-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-aruba-aoscx-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-athonet-epc-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-routers-atrica-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-atto-fibrebridge-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-aviat-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-backbox-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-barracuda-cloudgen-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-barracuda-bma-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-beeware-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-bgp-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-generic-bluecoat-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-switchs-brocade-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cambium-cnpilot-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cambium-epmp-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-security-cato-networks-api",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-chapsvision-crossing-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-firewalls-checkpoint-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-apic-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-firewalls-cisco-asa-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-callmanager-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-callmanager-sxml",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-esa-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-esa-xmlapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-firepower-fmc-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-firepower-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-ironport-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-meraki-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-meraki-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-prime-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-switchs-cisco-smallbusiness-standard-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-standard-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-standard-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-umbrella-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-vcs-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-voice-gateway-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-waas-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-wap-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cisco-wlc-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-citrix-appacceleration-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-loadbalancers-netscaler-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-citrix-sdx-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-colubris-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-cyberoam-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-dlink-dgs3100-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-dlink-standard-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-dell-6200",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-dell-6200-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-dell-nseries-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-dell-n4000",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-dell-os10-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-dell-sseries-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-switchs-dell-xseries-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-denyall-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-digi-anywhereusb-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-digi-portservers-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-digi-portserverts-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-digi-sarian-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-efficientip-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-enterasys-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-evertz-fc7800-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-nortel-standard-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-extreme-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-loadbalancers-f5-bigip-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-fiberstore-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-firewalls-forcepoint-sdwan-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-fortinet-fortiadc-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-fortinet-fortiauthenticator-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-fortinet-fortiauthenticator-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-fortinet-fortigate-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-firewalls-fortinet-fortigate-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-fortinet-fortimail-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-fortinet-fortimanager-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-fortinet-fortiswitch-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-fortinet-fortiweb-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-freebox-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-fritzbox-upnp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-device-gorgy-ntpserver-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-h3c-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-switchs-hirschmann-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-hp-moonshot-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-switchs-hp-procurve-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-hp-standard-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-hp-vc-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-hpe-athonet-alertmanager-api",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-hpe-athonet-node-exporter-api",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-huawei-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-huawei-wlc-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-ibm-bladecenter-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-infoblox-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-switchs-juniper-ex-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-juniper-ggsn-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-juniper-isg-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-routers-juniper-mseries-netconf",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-routers-juniper-mseries-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-firewalls-juniper-mag-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-firewalls-juniper-sa-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-firewalls-juniper-srx-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-firewalls-juniper-ssg-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-juniper-trapeze-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-kairos-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-loadbalancers-kemp-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-keysight-nvos-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-lenovo-flexsystem-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-lenovo-rackswitch-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-libraesva-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-meru-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-sensors-messpc-ethernetbox-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-microsens-g6-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-mikrotik-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-mitel-3300icp-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-moxa-switch-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-switchs-mrv-optiswitch-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-netasq-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-netgear-mseries-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-netgear-sseries-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-loadbalancers-netscaler-mpx8000-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-nokia-isam-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-nokia-timos-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-nvidia-mellanox-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-oneaccess-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-opengear-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-oracle-infiniband-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-oracle-otd-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-firewalls-paloalto-standard-api",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-firewalls-paloalto-standard-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-firewalls-paloalto-standard-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-patton-smartnode-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-routers-peplink-balance-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-peplink-pepwave-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-perle-ids-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-firewalls-pfsense-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-rad-airmux-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-radware-alteon-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-raisecom-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-routers-redback-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-riverbed-interceptor-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-riverbed-steelhead-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-ruckus-icx-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-ruckus-scg-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-ruckus-smartzone-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-ruckus-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-ruckus-zonedirector-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-ruggedcom",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-securactive-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-silverpeak-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-firewalls-sonicwall-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-sophos-es-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-firewalls-stonesoft",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-stormshield-api",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-stormshield-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-stormshield-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-symbol-wing-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-teldat-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-teltonika-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-tplink-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-ubiquiti-airfiber-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-ubiquiti-edge-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-ubiquiti-unifi-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-ucopia-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-vectra-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-versa-director-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-versa-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-viptela-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-watchguard-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-waystream-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-westermo-standard-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-zyxel-snmp",
            },
          ],
        },
        {
          type: "category",
          label: "Operating-system",
          link: {
            type: "generated-index",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-aix-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-aix-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/base-generic",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-f5os-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-freebsd-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-hpux-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-as400",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-as400-connector",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-linux-centreon-monitoring-agent",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-linux-nrpe",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-linux-nrpe3",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-linux-nrpe4",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-linux-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-linux-snmp-rs",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-linux-snmpv3",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-linux-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-linux-telegraf-agent",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-mac-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-picos-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-solaris-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-windows-centreon-monitoring-agent",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-windows-nrpe",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-windows-nsclient-05-nrpe",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-windows-nsclient-05-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-windows-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-windows-snmp-rs",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-windows-telegraf-agent",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/operatingsystems-windows-wsman",
            },
          ],
        },
        {
          type: "category",
          label: "Printer",
          link: {
            type: "generated-index",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-printers-standard-rfc3805-snmp",
            },
          ],
        },
        {
          type: "category",
          label: "Protocol",
          link: {
            type: "generated-index",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-bgp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/infrastructure-dhcp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-dns",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-ftp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-snmp-rs",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-http",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-imap",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-jmx",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-ldap",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-modbus",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-ntp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-ospf",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/infrastructure-pop",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-cifs",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-dhcp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-sftp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-udp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-whois",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-radius",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-smtp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-tcp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-telnet",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-tftp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-protocol-x509",
            },
          ],
        },
        {
          type: "category",
          label: "Sensor",
          link: {
            type: "generated-index",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-abb-cms700-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-sensors-akcp-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-sensors-apc-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-sensors-comet-p8000-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-sensors-geist-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-sensors-hwgste-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-sensors-jacarta-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-lmsensors-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-sensors-netbotz-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-sensors-rittal-cmc3-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-sensors-sensorip-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-sensors-serverscheck-sensorgateway-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-sensors-sensormetrix-em01-web",
            },
          ],
        },
        {
          type: "category",
          label: "Storage",
          link: {
            type: "generated-index",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-adic-tape-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-avid-isis-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-bdt-multistak-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-buffalo-terastation-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-datacore-api",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-dell-compellent-api",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-dell-compellent-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-dell-equallogic-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-dell-fluidfs-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-dell-md3000-smcli",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-dell-me4-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-dell-ml6000-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-dell-powerstore-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-dell-tl2000-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-emc-celerra-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-emc-clariion-navisphere",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-emc-datadomain-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-emc-isilon-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-backup-emc-recoverypoint-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-emc-symmetrix-cma",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-emc-symmetrix-nrpe",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-emc-symmetrix-nsclient-05-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-emc-unisphere-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-emc-vplex-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-emc-xtremio-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-exagrid-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-fujitsu-eternus-dx-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hitachi-eseries-cma",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hitachi-hcp-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hitachi-hnas-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hitachi-standard-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hp-3par-7000-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hp-3par-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hp-eva-cli",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hp-lefthand-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hp-msa2000-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hp-msl-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hp-p2000-xmlapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hp-storeonce-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hp-storeonce3-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hp-storeonce4-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hp-storeonce-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hpe-alletra-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-hpe-primera-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-huawei-oceanstor-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-ibm-ds3000-smcli",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-ibm-ds4000-smcli",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-ibm-ds5000-smcli",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-ibm-fs900-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-ibm-storwize-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-ibm-ts2900-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-ibm-ts3100-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-ibm-ts3200-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-ibm-ts3500-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-kaminario-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-lenovo-iomega-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-lenovo-sseries-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-netapp-ontap-oncommandapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-netapp-ontap-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-netapp-ontap-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-netapp-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-netapp-santricity-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-netapp-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-netgear-readynas-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-nimble-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-nimble-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-oracle-zs-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-oracle-zs-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-overland-neo-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-panzura-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-purestorage-flasharray-legacy-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-purestorage-flasharray-v2-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-purestorage-flashblade-v2-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-purestorage-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-qnap-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-qsan-nas-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-quantum-dxi-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-quantum-scalar-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-storagetek-sl-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-synology-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-veritas-nba-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-violin-3000-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-storage-wd-nas-snmp",
            },
          ],
        },
        {
          type: "category",
          label: "Toip-voip",
          link: {
            type: "generated-index",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-telephony-alcatel-oxe-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-voip-asterisk",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-audiocodes-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-telephony-avaya-aes-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-telephony-avaya-cm-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-telephony-avaya-mediagateway-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-polycom-dma-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-polycom-hdx-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-polycom-rmx-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-devices-polycom-rprm-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/network-sonus-sbc-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-voip-xivo",
            },
          ],
        },
        {
          type: "category",
          label: "Ups-pdu",
          link: {
            type: "generated-index",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-ups-alpha-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-ats-apc",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-pdu-apc-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-ups-apc-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-pdu-clever-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-pdu-cyberpower-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-ups-cyberpower-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-ats-eaton-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-pdu-eaton-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-ups-ees-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-pdu-emerson-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-pdu-gude-epc-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-ups-himoinsa-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-ups-hp-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-ups-inmatics-sputnik-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-ups-mge-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-ups-nitram-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-ups-phoenixtec-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-ups-powerware-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-pdu-raritan-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-ups-riello-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-pdu-schleifenbauer-gateway-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-ups-socomec-netvision-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/hardware-ups-standard-rfc1628-snmp",
            },
          ],
        },
        {
          type: "category",
          label: "Virtualization",
          link: {
            type: "generated-index",
          },
          items: [
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/virtualization-hpe-simplivity-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/virtualization-hyperv-2012-cma",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/virtualization-hyperv-2012-nrpe",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/virtualization-hyperv-nscp-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/virtualization-linux-libvirt-cma",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/virtualization-linux-libvirt-ssh",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/virtualization-nutanix-snmp",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/virtualization-proxmox-ve-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-virtualization-vates-host-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-virtualization-vates-vm-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-virtualization-vates-pool-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-virtualization-vates-xenorchestra-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/virtualization-vmware2-esx",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/virtualization-vmware2-esx-wsman",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/virtualization-vmware2-vcenter-generic",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/virtualization-vmware2-vcenter-4",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/virtualization-vmware2-vcenter-5",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/virtualization-vmware2-vcenter-6",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/virtualization-vmware2-vm",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/application-virtualization-vmware8-esx-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-virtualization-vmware8-vcenter-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-virtualization-vmware8-vcsa-restapi",
            },
            {
              type: "doc",
              id: "integrations/plugin-packs/procedures/applications-virtualization-vmware8-vm-restapi",
            },
          ],
        },
      ],
    },
  ],
};
