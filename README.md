# 🏢 Sistema de Portaria Digital

O Sistema de Portaria Digital é uma aplicação web desenvolvida em Node.js para gerenciamento de moradores e controle de acessos em condomínios e edifícios. O sistema permite cadastrar moradores, registrar entradas e saídas e consultar o histórico completo de movimentações, garantindo maior organização e segurança.

## 🎯 Objetivo

Desenvolver uma solução para automatizar o controle de acesso de moradores, registrando horários de entrada e saída em um banco de dados relacional, utilizando a arquitetura MVC para melhor organização e manutenção do código.

---

## 🚀 Funcionalidades

### 👤 Cadastro de Moradores

* Cadastro de nome e CPF.
* Validação de CPF único no banco de dados.
* Listagem de todos os moradores cadastrados.

### 🚪 Controle de Acessos

* Registro de entrada com data e hora automáticas.
* Registro de saída com atualização do horário de saída.
* Verificação de entrada já existente para evitar duplicidade.
* Verificação de saída apenas para moradores que estão no prédio.

### 📋 Histórico de Movimentações

* Exibição completa dos registros de acesso.
* Consulta por nome do morador.
* Exibição do status atual ("No Prédio" ou "Saiu").


## 🗄️ Banco de Dados

```sql
CREATE DATABASE sistema_portaria;
USE sistema_portaria;

CREATE TABLE Moradores (
    id INT PRIMARY KEY AUTO_INCREMENT,
    Nome VARCHAR(255) NOT NULL,
    CPF VARCHAR(20) NOT NULL UNIQUE
);

CREATE TABLE Acessos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    Pessoas_id INT,
    data_entrada DATETIME DEFAULT CURRENT_TIMESTAMP,
    data_saida DATETIME NULL,
    FOREIGN KEY (Pessoas_id)
    REFERENCES Moradores(id)
    ON DELETE CASCADE
);
```



## 🔒 Regras de Negócio

* Não é permitido registrar duas entradas consecutivas para o mesmo morador.
* Não é permitido registrar saída sem uma entrada aberta.
* O CPF deve ser único para cada morador.
* Ao excluir um morador, seus registros de acesso são removidos automaticamente através do `ON DELETE CASCADE`.


## 👥 Dev Team

* Anna Clara 
* Haifa cecília 
* Roxtxibel daniela
* SOfia vicente

---

## 📖 Aprendizados Aplicados

* Desenvolvimento Web com Node.js
* Programação Orientada à Arquitetura MVC
* Integração com Banco de Dados MariaDB
* CRUD de Moradores
* Relacionamentos entre tabelas
* Rotas com Express
* Templates Dinâmicos com EJS
* Controle de Acesso e Validação de Dados
* Boas práticas de organização de código

---

## 📌 Status do Projeto

✅ Concluído para fins acadêmicos e demonstração de conceitos de desenvolvimento web full stack.
