#!/bin/bash
cd /home/node/backend

if [ -e /home/node/backend/package.json ]; then
  echo -e "\e[32m Project found \e[0m"

  if ! [ -e /home/node/backend/.env ]; then
    echo -e "\n\e[32;1m Please copy the .env file and configure the environment variables  \e[0m"
    exit 1
  fi

  echo -e "\e[32m Installing dependencies \e[0m"
  npm install
  echo -e "\n\e[32m Dependencies installed \e[0m"

  echo -e "\e[32m Running migrations\e[0m"
  npx prisma generate
  npx prisma migrate dev
  echo -e "\e[32m Migrations completed \e[0m"

  echo -e "\e[32m Container Ready \e[32m"
  # tail -f /dev/null
  npm run start:dev

else
  echo -e "\e[33;1m *** Warning - Project or file package.json does not exist *** \e[0m"

  echo -e "\e[32;1m Keeping the container up \e[0m"
  tail -f /dev/null
fi