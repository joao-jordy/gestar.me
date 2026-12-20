import dayjs from 'dayjs/esm';

import { IUserManagement, NewUserManagement } from './user-management.model';

export const sampleWithRequiredData: IUserManagement = {
  login: 'DaviLucca_Moraes',
  email: 'Alessandra_Carvalho66@hotmail.com',
};

export const sampleWithPartialData: IUserManagement = {
  id: 18824,
  login: 'Joana_Melo32',
  firstName: 'Morgana',
  lastName: 'Saraiva',
  email: 'Maite.Melo@live.com',
  activated: true,
  langKey: 'en',
  lastModifiedBy: 'financiar meanwhile youthfully',
  lastModifiedDate: dayjs('2023-12-25T06:46'),
};

export const sampleWithFullData: IUserManagement = {
  id: 26558,
  login: 'Celia25',
  firstName: 'Davi',
  lastName: 'Moreira',
  email: 'MariaEduarda.Saraiva27@bol.com.br',
  activated: false,
  langKey: 'en',
  imageUrl: 'likewise',
  createdBy: 'nor',
  createdDate: dayjs('2023-12-25T10:49'),
  lastModifiedBy: 'molhado',
  lastModifiedDate: dayjs('2023-12-25T02:42'),
};

export const sampleWithNewData: NewUserManagement = {
  email: 'Lorenzo92@yahoo.com',
  login: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
