// Measurements from the supplied lower front photograph (335x597 px).
// Pixel landmarks are approximate, not camera-calibrated factory dimensions.
export const frontReference=Object.freeze({
 image:{width:335,height:597},
 pixels:{outerLeft:14,outerRight:324,roofTop:357,ground:542,
  hoodFrontLeft:[64,474],hoodFrontRight:[276,474],
  hoodRearLeft:[92,421],hoodRearRight:[246,421],
  glassBaseLeft:[42,413],glassBaseRight:[294,413],
  glassTopLeft:[87,357],glassTopRight:[242,357],
  leftLamp:[[49,444],[76,450],[65,472]],rightLamp:[[263,450],[290,444],[277,472]],
  leftPanelLower:[58,504],rightPanelLower:[282,504],maskBottom:517,splitterBottom:540},
 metres:{width:2,roof:1.15,hoodFrontHalf:.68,hoodRearHalf:.50,glassBaseHalf:.81,
  glassTopHalf:.51,stripHeight:.015,stripY:.478,maskBottomY:.203,
  sidePanelBottomY:.254,splitterTopY:.168,clearance:.105},
 notes:'Perspective reconstruction, not measured factory CAD. Length and wheelbase retain previously agreed work values.'
});
