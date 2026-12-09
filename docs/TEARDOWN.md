# Teardown runbook · Group 7

Run in Azure Cloud Shell (Bash) by the host, only after the live presentation.

```bash
RG=rg-cpsy300-project-group7
APP=fn-recipes-group7-1234
CA=ca-recipes-group7
LANGRES=lang-recipes-group7-1234
# 1 · AI Language: note its region, delete it, then purge it
LANG_LOC=$(az cognitiveservices account show -g $RG -n $LANGRES --query location -o tsv)
az cognitiveservices account delete -g $RG -n $LANGRES
az cognitiveservices account purge -g $RG -n $LANGRES -l $LANG_LOC
# 2 · Bonus: Key Vault - delete, then purge
az keyvault delete -n kv-group7-1234
az keyvault purge -n kv-group7-1234
az keyvault list-deleted -o table
# 3 · Everything else: the whole project resource group (5 to 15 minutes)
az group delete -n $RG --yes
# 4 · The proof (screenshot 9)
az group list -o table
az cognitiveservices account list-deleted -o table
```

## What each command removes

- `RG=`, `APP=`, `CA=`, `LANGRES=`: set our resource names; they remove nothing.
- `LANG_LOC=...`: reads the Language resource's region, which the purge needs; removes nothing.
- `az cognitiveservices account delete`: deletes the AI Language resource `lang-recipes-group7-1234` (it stays soft-deleted for 48 hours).
- `az cognitiveservices account purge`: removes the soft-deleted Language resource permanently.
- `az keyvault delete`: deletes the Key Vault `kv-group7-1234` and the GitHub client secret in it (soft-deleted).
- `az keyvault purge`: removes the soft-deleted Key Vault permanently.
- `az keyvault list-deleted`: checks that no deleted vault is left.
- `az group delete`: deletes `rg-cpsy300-project-group7` and everything still in it: the container registry, the container app and its environment, the managed identities, Cosmos DB, both storage accounts, Service Bus, the Event Grid topic, the Function App and its plan, and Application Insights.
- `az group list`: proves the resource group is gone.
- `az cognitiveservices account list-deleted`: proves no Language resource is left soft-deleted.

After running it, delete the GitHub OAuth app `cpsy300-group7-signin` (GitHub → Settings → Developer settings → OAuth Apps). Keep the repository.