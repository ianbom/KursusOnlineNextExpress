import { useState, useEffect, useMemo } from 'react';
import { Course } from '@/lib/interfaces/course';
import { Categories } from '@/lib/interfaces/categories';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

