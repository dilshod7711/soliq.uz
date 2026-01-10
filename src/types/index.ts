export interface Iuser {
  id: number;
  username: string;
  email: string;
  password: string;
  address?: IAddress;
  phone?: string;
  company?: ICompany;
}

interface IAddress {
  city?: string;
  street?: string;
  zipcode?: string;
  geo?: IGeo;
}

interface IGeo {
  lat: string;
  lng: string;
}

interface ICompany {
  name?: string;
}
