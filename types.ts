import React from 'react';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export interface ApiResponse {
  status: number;
  data: any;
  headers: Record<string, string>;
  time: number; // ms
}

export interface ApiRequest {
  method: HttpMethod;
  endpoint: string;
  body?: string;
  headers?: Record<string, string>;
}

export interface Challenge {
  id: number;
  title: string;
  description: string;
  hint: string;
  expectedMethod: HttpMethod;
  expectedEndpoint: string; // partial match
  completed: boolean;
}

export enum Section {
  HERO = 'hero',
  THEORY = 'theory',
  COMPARISONS = 'comparisons',
  DEEP_DIVE = 'deep_dive',
  PRACTICE = 'practice',
  CHALLENGES = 'challenges'
}