import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureSecurityAutoprovisioningsettings implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Security Autoprovisioningsettings',
                name: 'N8nDevAzureSecurityAutoprovisioningsettings',
                icon: { light: 'file:./azure-security-autoprovisioningsettings.png', dark: 'file:./azure-security-autoprovisioningsettings.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure Security Center API specification',
                defaults: { name: 'Azure Security Autoprovisioningsettings' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureSecurityAutoprovisioningsettingsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
