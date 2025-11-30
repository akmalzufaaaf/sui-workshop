"use client";
import Balance from "@/components/Balance";
import ListMyEscrow from "@/components/ListMyEsxrow";
import Escrow from "@/components/transaction/Escrow";
import Faucet from "@/components/transaction/Faucet";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WalletConnection } from "@/components/WalletConnection";

export default function page() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-4xl font-bold">Workshop SUI - Frontend</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <span>Start Here!</span>
        <WalletConnection />
        <Balance />
        <Faucet />
        <Escrow />
        <ListMyEscrow />
      </CardContent>
    </Card>
  )
};
