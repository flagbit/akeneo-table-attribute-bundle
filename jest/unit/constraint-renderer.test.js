/**
 * @jest-environment jsdom
 */
describe('Constraint renderer', function () {
    var JsonGeneratorRendererConstraint;

    beforeAll(function () {
        var Observer = function () {
            this.watch = function () {};
            this.notify = function () {};
        };
        var jQueryStub = function () {
            return {
                select2: function () {
                    return { on: function () {} };
                }
            };
        };

        global.define = function (dependencies, factory) {
            JsonGeneratorRendererConstraint = factory(Observer, jQueryStub);
        };
        require('../../src/Resources/public/js/Json/Renderer/Constraint.js');
        delete global.define;
    });

    function render(data) {
        var container = document.createElement('div');
        var renderer = new JsonGeneratorRendererConstraint(true, container);
        renderer.render(data);

        return { container: container, renderer: renderer };
    }

    function optionValues(container) {
        return Array.prototype.map.call(container.querySelectorAll('option'), function (option) {
            return option.value;
        });
    }

    it('offers the positive number constraints', function () {
        var values = optionValues(render({}).container);

        expect(values).toContain('Positive');
        expect(values).toContain('PositiveOrZero');
    });

    it('keeps offering the existing constraints', function () {
        var values = optionValues(render({}).container);

        expect(values).toContain('NotBlank');
        expect(values).toContain('Email');
        expect(values).toContain('Issn');
    });

    it('keeps a configured PositiveOrZero constraint when the column is read back', function () {
        var rendered = render({ NotBlank: {}, PositiveOrZero: {} });

        expect(rendered.renderer.read()).toEqual({ NotBlank: {}, PositiveOrZero: {} });
    });

    it('reads a selected Positive constraint', function () {
        var rendered = render({});
        rendered.container.querySelector('option[value="Positive"]').selected = true;

        expect(rendered.renderer.read()).toEqual({ Positive: {} });
    });
});
