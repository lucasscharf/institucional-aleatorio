# Backup e segredos

## Backup

O site não tem banco nem arquivo enviado por usuário. Todo o estado está no Git, então não há backup a agendar. Para restaurar, siga o deploy a partir do commit desejado.

## Segredos

Não há segredo. A imagem não guarda credencial e o container não fala com nenhum serviço.

## Contato publicado

E-mail, WhatsApp e CNPJ não são segredos, mas são dados que não devem ficar no repositório público (ADR-0003). Eles ficam em `institucional/.env` no `servidor-demos`, fora do Git e com modo 0600:

```sh
CONTACT_EMAIL=contato@aleatoriosolucoes.com.br
CONTACT_WHATSAPP=55489XXXXXXXX
CNPJ=00000000000000
```

Para trocar um deles, edite o arquivo e rode `make institucional-up`. O build embute os valores no HTML.
