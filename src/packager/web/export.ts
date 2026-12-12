import {setAdapter} from '../adapter.ts';
import Packager from '../packager.js';
import WebAdapter from './adapter.ts';

setAdapter(new WebAdapter());

export default Packager;
