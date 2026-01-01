
import { Upgrade } from './types';

export const UPGRADES: Upgrade[] = [
  {
    id: 'cleats',
    name: 'Chuteiras Novas',
    description: 'Melhore seu chute individual.',
    baseCost: 15,
    baseGps: 0,
    baseGpc: 1,
    icon: 'fa-shoe-prints'
  },
  {
    id: 'street_player',
    name: 'Jogador de Várzea',
    description: 'Um amigo para ajudar nos gols.',
    baseCost: 100,
    baseGps: 1,
    baseGpc: 0,
    icon: 'fa-user'
  },
  {
    id: 'coach',
    name: 'Treinador Amador',
    description: 'Organiza a bagunça em campo.',
    baseCost: 500,
    baseGps: 5,
    baseGpc: 0,
    icon: 'fa-user-tie'
  },
  {
    id: 'ball_machine',
    name: 'Lançador de Bolas',
    description: 'Tecnologia para treinar finalização.',
    baseCost: 2500,
    baseGps: 15,
    baseGpc: 2,
    icon: 'fa-robot'
  },
  {
    id: 'scout',
    name: 'Olheiro Profissional',
    description: 'Traz talentos do mundo todo.',
    baseCost: 10000,
    baseGps: 50,
    baseGpc: 0,
    icon: 'fa-binoculars'
  },
  {
    id: 'training_center',
    name: 'Centro de Treinamento',
    description: 'Infraestrutura de ponta.',
    baseCost: 50000,
    baseGps: 200,
    baseGpc: 10,
    icon: 'fa-building'
  },
  {
    id: 'stadium',
    name: 'Estádio Próprio',
    description: 'Milhares de torcedores empurrando.',
    baseCost: 250000,
    baseGps: 1000,
    baseGpc: 0,
    icon: 'fa-monument'
  },
  {
    id: 'soccer_academy',
    name: 'Academia de Futebol',
    description: 'Fábrica de craques infinita.',
    baseCost: 1000000,
    baseGps: 5000,
    baseGpc: 50,
    icon: 'fa-graduation-cap'
  },
  {
    id: 'ai_factory',
    name: 'Fábrica de Robôs Jogadores',
    description: 'O futuro do futebol é cibernético.',
    baseCost: 10000000,
    baseGps: 25000,
    baseGpc: 0,
    icon: 'fa-microchip'
  },
  {
    id: 'galactic_league',
    name: 'Franquia Intergaláctica',
    description: 'Gols vindos de outras galáxias.',
    baseCost: 100000000,
    baseGps: 150000,
    baseGpc: 500,
    icon: 'fa-rocket'
  }
];

export const INITIAL_STATE = {
  goals: 0,
  totalGoalsLifetime: 0,
  gps: 0,
  gpc: 1,
  inventory: {},
  lastCommentary: 'Bem-vindo ao FutClicker! Comece a chutar para marcar gols.',
  lastUpdate: Date.now()
};
