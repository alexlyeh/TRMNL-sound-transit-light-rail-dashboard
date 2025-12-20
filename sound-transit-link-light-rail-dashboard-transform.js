function transform(input) {
  const polyline_and_stops = {
    data: {
      entry: {
        stopGroupings: [
          {
            stopGroups: [
              input.IDX_2.data.entry.stopGroupings[0].stopGroups[0]
            ]
          }
        ]
      },
      references: {
        stops: input.IDX_2.data.references.stops
      }
    }
  }
  
  return {
    IDX_0: {
      data: {
        entry: input.IDX_0.data.entry,
        references: {
          situations: input.IDX_0.data.references.situations
        }
      }
    },
    IDX_1: {
      data: {
        entry: input.IDX_1.data.entry,
        references: {
          situations: input.IDX_1.data.references.situations
        }
      }
    },
    IDX_2: polyline_and_stops
  }
}