import { createAsyncThunk } from "@reduxjs/toolkit";
import { limitToFirst, orderByKey, ref, query, get } from "firebase/database";
import { db } from "src/firebaseConfig";
import { Teacher, TeacherType } from "src/types";

const PAGE_SIZE = Number(2);

interface IThunkReturn {
  items: Teacher[];
  hasMore: boolean;
}

interface IState {
  state: { teachers: TeacherType };
}

export const fetchTeachers = createAsyncThunk<IThunkReturn, void, IState>(
  "teachers/fetchTeachers",
  async (_, { rejectWithValue, getState }) => {
    const count = getState().teachers.items.length + PAGE_SIZE;

    try {
      const data = await get(
        query(ref(db, "teachers"), orderByKey(), limitToFirst(count + 1)),
      );

      const teachersData = Object.entries(data.val()).map(([id, data]) => ({
        id,
        ...(data as Omit<Teacher, "id">),
      }));

      return {
        items: teachersData.slice(0, count),
        hasMore: teachersData.length > count,
      };
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
