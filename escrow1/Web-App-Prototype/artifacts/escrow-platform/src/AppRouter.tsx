import React from 'react';
import { Route, Switch } from "wouter";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Upload from "@/pages/Upload";
import Extraction from "@/pages/Extraction";
import Rules from "@/pages/Rules";
import Onboard from "@/pages/Onboard";
import ContractDetail from "@/pages/ContractDetail";
import Funding from "@/pages/Funding";
import Inspection from "@/pages/Inspection";
import Release from "@/pages/Release";
import Audit from "@/pages/Audit";

export function AppRouter() {
  return (
    <Switch>
      <Route path="/" component={Login} />
      <Route path="/login" component={Login} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/upload" component={Upload} />
      <Route path="/extraction" component={Extraction} />
      <Route path="/rules" component={Rules} />
      <Route path="/onboard" component={Onboard} />
      <Route path="/contract/:id" component={ContractDetail} />
      <Route path="/funding" component={Funding} />
      <Route path="/inspection" component={Inspection} />
      <Route path="/release" component={Release} />
      <Route path="/audit" component={Audit} />
      <Route>404 Not Found</Route>
    </Switch>
  );
}
