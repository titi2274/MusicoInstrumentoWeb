-- CreateTable
CREATE TABLE "musicos" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "foto" TEXT NOT NULL,
    "cpf" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "especializacaoMusical" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "musicos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "instrumentos" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "anoFabricacao" INTEGER NOT NULL,
    "estadoConservacao" TEXT NOT NULL,
    "naipe" TEXT NOT NULL,
    "afinacao" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "instrumentos_pkey" PRIMARY KEY ("id")
);
