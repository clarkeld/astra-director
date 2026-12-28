import React from 'react';
import {AbsoluteFill, Composition, Easing, interpolate, registerRoot, useCurrentFrame, useVideoConfig} from 'remotion';

function FieldTitle({title, place}) {
  const frame = useCurrentFrame();
  const {durationInFrames, fps, height} = useVideoConfig();
  const seconds = frame / fps;
  const left = (durationInFrames - 1 - frame) / fps;
  const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
  const enter = (delay) => interpolate(seconds, [delay, delay + 0.78], [0, 1], {
    ...clamp, easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(left, [0, 0.62], [0, 1], clamp);
  const reveal = enter(0.18);
  return (
    <AbsoluteFill style={{opacity: exit, overflow: 'hidden'}}>
      <AbsoluteFill style={{opacity: enter(0), background:
        'radial-gradient(ellipse 55% 57% at 7% 96%, rgba(5,21,20,.75), transparent)'}}/>
      <div style={{position:'absolute', left:'7%', bottom:'12%', color:'#fffdf6',
        transformOrigin:'bottom left', transform:'scale(' + height / 720 + ')'}}>
        <div style={{display:'flex', alignItems:'center', gap:15, opacity:enter(0),
          font:'600 18px "Avenir Next", sans-serif', letterSpacing:'5px', color:'#f2da9e'}}>
          <div style={{height:2, width:50 * enter(0), backgroundColor:'currentColor'}}/>
          {place}
        </div>
        <div style={{overflow:'hidden', marginTop:10}}>
          <div style={{font:'600 65px "Songti SC", "STSong", serif', letterSpacing:10,
            lineHeight:1.38, opacity:reveal, transform:'translateY(' + (1 - reveal) * 36 + 'px)'}}>
            {title}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

const Root = () => <Composition id="FieldTitle" component={FieldTitle}
  width={1280} height={720} fps={25} durationInFrames={110}
  defaultProps={{title:'在风里', place:''}}/>;
registerRoot(Root);
