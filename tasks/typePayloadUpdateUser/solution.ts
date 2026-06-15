enum ERoles {
  Admin = 'admin',
  Developer = 'developer',
  User = 'user',
}

const roles1: ERoles[] = [ERoles.Admin, ERoles.Developer, ERoles.User];

type TFormData = {
  id: number;
  name: string;
  email?: string;
  age: number;
  role: ERoles.Developer;
  isActive: boolean;
};

const data: TFormData = {
  id: 1,
  name: 'Андрей',
  email: 'andrew@mail.ru',
  age: 40,
  role: ERoles.Developer,
  isActive: true,
};

const data2: TFormData = {
  id: 2,
  name: 'Андрей',
  age: null,
  role: ERoles.Developer,
  isActive: true,
};

type TPayloadData = Partial<Omit<TFormData, 'id'>>;

async function updateUser(
  userId: TFormData['id'],
  payload: TPayloadData
): Promise<TFormData | null> {
  try {
    const response = await fetch(`https://stackblitz.com/user/${userId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    let data = (await response.json()) as TFormData;

    return data;
  } catch (e) {
    return null;
  }
}

updateUser(1, data2);
