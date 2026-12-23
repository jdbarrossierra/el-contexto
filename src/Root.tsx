import { Composition } from 'remotion';
import { InflationDemo } from './inflation/InflationDemo';
import { video } from './inflation/timing';

export function RemotionRoot() {
  return <Composition id="InflationDemo" component={InflationDemo} {...video} />;
}
