import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureSecurityAutoprovisioningsettingsApi implements ICredentialType {
        name = 'N8nDevAzureSecurityAutoprovisioningsettingsApi';

        displayName = 'Azure Security Autoprovisioningsettings API';

        icon: Icon = { light: 'file:../nodes/AzureSecurityAutoprovisioningsettings/azure-security-autoprovisioningsettings.png', dark: 'file:../nodes/AzureSecurityAutoprovisioningsettings/azure-security-autoprovisioningsettings.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Security Autoprovisioningsettings API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
