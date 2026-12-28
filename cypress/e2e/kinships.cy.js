import { calculateKinships, findSameAncestor } from '../../src/features/kinships/calculate-kinships'

describe('Kinships with unordered parents', () => {
  function person(id, gender, parents = [], children = []) {
    return { id, data: { gender }, rels: { parents, children, spouses: [] } }
  }

  it('finds the shared parent at either index', () => {
    const data = [
      person('dad', 'M', [], ['me']),
      person('mom', 'F', [], ['me', 'sis']),
      person('step', 'M', [], ['sis']),
      person('me', 'M', ['dad', 'mom']),
      person('sis', 'F', ['mom', 'step']),
    ]
    expect(calculateKinships('me', data, {}).sis).to.equal('Half sister')
    expect(calculateKinships('sis', data, {}).me).to.equal('Half brother')
    expect(findSameAncestor('me', 'sis', data).found).to.deep.equal(['mom'])
  })

  it('recognizes full siblings with reversed parents', () => {
    const data = [
      person('dad', 'M', [], ['me', 'sis']),
      person('mom', 'F', [], ['me', 'sis']),
      person('me', 'M', ['dad', 'mom']),
      person('sis', 'F', ['mom', 'dad']),
    ]
    expect(calculateKinships('me', data, {}).sis).to.equal('sister')
    expect(findSameAncestor('me', 'sis', data).found).to.have.members(['mom', 'dad'])
  })
})
